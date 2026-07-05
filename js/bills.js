"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 3A - BILL PAYMENT
========================================================= */

const BillsModule = {
    selectedCategory: "pln",
    currentBill: null,
    selectedPaymentMethod: null,
    isProcessingPayment: false,
    isInitialized: false,

    qrisTimer: null,
    qrisSecondsRemaining: 300,


    /* =====================================================
       CATEGORY CONFIG
    ===================================================== */

    categoryConfig: {
        pln: {
            name: "Listrik PLN",
            shortName: "PLN",
            icon: "fa-bolt",
            inputLabel: "ID Pelanggan PLN",
            placeholder: "Contoh: 10001",
            helper: "Masukkan 5 digit ID pelanggan PLN."
        },

        pdam: {
            name: "Tagihan PDAM",
            shortName: "PDAM",
            icon: "fa-droplet",
            inputLabel: "ID Pelanggan PDAM",
            placeholder: "Contoh: 20001",
            helper: "Masukkan 5 digit ID pelanggan PDAM."
        },

        internet: {
            name: "Internet & TV Kabel",
            shortName: "Internet",
            icon: "fa-wifi",
            inputLabel: "ID Pelanggan Internet",
            placeholder: "Contoh: 30001",
            helper: "Masukkan 5 digit ID pelanggan Internet."
        },

        seminar: {
            name: "Seminar / Event",
            shortName: "Seminar",
            icon: "fa-calendar-check",
            inputLabel: "ID Peserta Seminar",
            placeholder: "Contoh: 40001",
            helper: "Masukkan 5 digit ID peserta Seminar."
        }
    },


    /* =====================================================
       CACHE ELEMENTS
    ===================================================== */

    cacheElements() {
        this.categoryButtons =
            document.querySelectorAll(
                "[data-bill-category]"
            );

        this.billForm =
            document.getElementById(
                "billForm"
            );

        this.billFormTitle =
            document.getElementById(
                "billFormTitle"
            );

        this.billFormDescription =
            document.getElementById(
                "billFormDescription"
            );

        this.billNumberLabel =
            document.getElementById(
                "billNumberLabel"
            );

        this.billNumberInput =
            document.getElementById(
                "billNumberInput"
            );

        this.billNumberHelper =
            document.getElementById(
                "billNumberHelper"
            );

        this.billNumberError =
            document.getElementById(
                "billNumberError"
            );

        this.checkBillButton =
            document.getElementById(
                "checkBillButton"
            );

        this.billResultSection =
            document.getElementById(
                "billResultSection"
            );

        this.billResultContent =
            document.getElementById(
                "billResultContent"
            );

        this.billPaymentSection =
            document.getElementById(
                "billPaymentSection"
            );

        this.paymentMethodButtons =
            document.querySelectorAll(
                "[data-payment-method]"
            );

        this.paymentMethodDetail =
            document.getElementById(
                "paymentMethodDetail"
            );

        this.billPaymentTotal =
            document.getElementById(
                "billPaymentTotal"
            );

        this.processBillPaymentButton =
            document.getElementById(
                "processBillPaymentButton"
            );

        this.cancelBillPaymentButton =
            document.getElementById(
                "cancelBillPaymentButton"
            );
    },


    /* =====================================================
       INITIALIZE
    ===================================================== */

    initialize() {
        if (this.isInitialized) {
            return;
        }

        this.cacheElements();

        if (
            !this.billNumberInput
            || !this.checkBillButton
            || !this.billResultSection
            || !this.billResultContent
        ) {
            console.warn(
                "BillsModule: elemen utama halaman tagihan tidak ditemukan."
            );

            return;
        }

        this.bindEvents();

        this.selectCategory("pln");

        this.isInitialized = true;

        console.log(
            "BillsModule berhasil diinisialisasi."
        );
    },


    /* =====================================================
       BIND EVENTS
    ===================================================== */

    bindEvents() {
        this.categoryButtons.forEach((button) => {
            button.addEventListener(
                "click",
                () => {
                    this.selectCategory(
                        button.dataset.billCategory
                    );
                }
            );
        });


        if (this.billForm) {
            this.billForm.addEventListener(
                "submit",
                (event) => {
                    event.preventDefault();

                    this.handleCheckBill();
                }
            );

        } else if (this.checkBillButton) {
            this.checkBillButton.addEventListener(
                "click",
                () => {
                    this.handleCheckBill();
                }
            );
        }


        if (this.billNumberInput) {
            this.billNumberInput.addEventListener(
                "input",
                () => {
                    this.handleInput();
                }
            );


            if (!this.billForm) {
                this.billNumberInput.addEventListener(
                    "keydown",
                    (event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();

                            this.handleCheckBill();
                        }
                    }
                );
            }
        }


        this.paymentMethodButtons.forEach((button) => {
            button.addEventListener(
                "click",
                () => {
                    this.selectPaymentMethod(
                        button.dataset.paymentMethod
                    );
                }
            );
        });


        if (this.processBillPaymentButton) {
            this.processBillPaymentButton.addEventListener(
                "click",
                () => {
                    this.processPayment();
                }
            );
        }


        if (this.cancelBillPaymentButton) {
            this.cancelBillPaymentButton.addEventListener(
                "click",
                () => {
                    this.closePaymentSection();
                }
            );
        }
    },


    /* =====================================================
       SELECT CATEGORY
    ===================================================== */

    selectCategory(category) {
        if (!this.categoryConfig[category]) {
            return;
        }

        this.selectedCategory = category;

        this.currentBill = null;

        this.closePaymentSection();

        const config =
            this.categoryConfig[category];


        this.categoryButtons.forEach((button) => {
            const active =
                button.dataset.billCategory
                === category;

            button.classList.toggle(
                "bill-category-active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });


        if (this.billFormTitle) {
            this.billFormTitle.textContent =
                config.name;
        }


        if (this.billFormDescription) {
            this.billFormDescription.textContent =
                `Cek informasi ${config.name} sebelum melakukan pembayaran.`;
        }


        if (this.billNumberLabel) {
            this.billNumberLabel.textContent =
                config.inputLabel;
        }


        this.billNumberInput.placeholder =
            config.placeholder;


        if (this.billNumberHelper) {
            this.billNumberHelper.textContent =
                config.helper;
        }


        this.billNumberInput.value = "";


        UI.clearFieldError(
            this.billNumberInput,
            this.billNumberError
        );


        this.hideBillResult();


        /*
         * UPDATE BANNER PROMO KETIKA
         * USER MENGGANTI KATEGORI.
         */

        if (
            typeof renderActivePromoInformation
            === "function"
        ) {
            renderActivePromoInformation(
                category,
                0
            );
        }


        this.billNumberInput.focus();
    },


    /* =====================================================
       INPUT
    ===================================================== */

    handleInput() {
        let value =
            this.billNumberInput.value;

        value = value
            .replace(/\D/g, "")
            .slice(0, 5);

        this.billNumberInput.value =
            value;


        const validation =
            Validation.validateBillNumber(
                this.selectedCategory,
                value
            );


        if (
            value.length === 0
            || validation.valid
        ) {
            UI.clearFieldError(
                this.billNumberInput,
                this.billNumberError
            );
        }
    },


    /* =====================================================
       CHECK BILL
    ===================================================== */

    async handleCheckBill() {
        const customerId =
            this.billNumberInput.value.trim();


        const validation =
            Validation.validateBillNumber(
                this.selectedCategory,
                customerId
            );


        if (!validation.valid) {
            UI.showFieldError(
                this.billNumberInput,
                this.billNumberError,
                validation.message
            );


            this.billNumberInput.focus();


            UI.showToast(
                validation.message,
                "error"
            );


            return;
        }


        UI.clearFieldError(
            this.billNumberInput,
            this.billNumberError
        );


        this.setCheckButtonLoading(true);


        UI.showLoading(
            "Mengecek Tagihan",
            "Menghubungkan ke layanan simulasi..."
        );


        await Utils.delay(1100);


        const bill =
            BILL_DATA[
                this.selectedCategory
            ]?.[customerId];


        UI.hideLoading();


        this.setCheckButtonLoading(false);


        if (!bill) {
            this.currentBill = null;


            this.hideBillResult();


            if (
                typeof renderActivePromoInformation
                === "function"
            ) {
                renderActivePromoInformation(
                    this.selectedCategory,
                    0
                );
            }


            UI.showToast(
                "Data tagihan tidak ditemukan. Gunakan nomor pelanggan dummy yang tersedia.",
                "error"
            );


            return;
        }


        if (
            bill.status === "paid"
            || StorageService.isBillPaid(
                this.selectedCategory,
                customerId
            )
        ) {
            this.currentBill = null;


            this.hideBillResult();


            UI.showToast(
                "Tagihan ini sudah lunas dan tidak dapat dibayar kembali.",
                "warning"
            );


            return;
        }


        this.currentBill = {
            category:
                this.selectedCategory,

            ...bill
        };


        const total =
            this.getCurrentBillTotal();


        /*
         * TAMPILKAN JUMLAH CASHBACK.
         */

        if (
            typeof renderActivePromoInformation
            === "function"
        ) {
            renderActivePromoInformation(
                this.selectedCategory,
                total
            );
        }


        this.renderBillResult();


        UI.showToast(
            "Tagihan berhasil ditemukan.",
            "success"
        );
    },


    /* =====================================================
       GET TOTAL
    ===================================================== */

    getCurrentBillTotal() {
        if (!this.currentBill) {
            return 0;
        }


        return (
            Number(
                this.currentBill.amount || 0
            )
            +
            Number(
                this.currentBill.penalty || 0
            )
        );
    },


    /* =====================================================
       CHECK BUTTON LOADING
    ===================================================== */

    setCheckButtonLoading(isLoading) {
        this.checkBillButton.disabled =
            isLoading;


        this.checkBillButton.innerHTML =
            isLoading
                ? `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Memeriksa...
                `
                : `
                    <i class="fa-solid fa-magnifying-glass"></i>
                    Cek Tagihan
                `;
    },


    /* =====================================================
       RENDER BILL RESULT
    ===================================================== */

    renderBillResult() {
        if (!this.currentBill) {
            return;
        }


        const bill =
            this.currentBill;


        const config =
            this.categoryConfig[
                bill.category
            ];


        const total =
            this.getCurrentBillTotal();


        const providerRow =
            bill.provider
                ? `
                    <div class="bill-detail-item">
                        <span>Provider</span>

                        <strong>
                            ${Utils.escapeHTML(
                                bill.provider
                            )}
                        </strong>
                    </div>
                `
                : "";


        /*
         * INFORMASI CASHBACK JUGA DITAMPILKAN
         * LANGSUNG PADA HASIL TAGIHAN.
         */

        const cashback =
            typeof calculateActivePromoCashback
                === "function"
                ? calculateActivePromoCashback(
                    this.selectedCategory,
                    total
                )
                : 0;


        const promoResult =
            cashback > 0
                ? `
                    <div class="bill-total-card">
                        <div>
                            <span>
                                Promo Aktif
                            </span>

                            <p>
                                ${
                                    typeof getActivePromo
                                    === "function"
                                        ? Utils.escapeHTML(
                                            getActivePromo()?.name
                                            || "Promo Cashback"
                                        )
                                        : "Promo Cashback"
                                }
                            </p>
                        </div>

                        <strong>
                            Cashback
                            ${Utils.formatRupiah(
                                cashback
                            )}
                        </strong>
                    </div>
                `
                : "";


        this.billResultContent.innerHTML = `
            <div class="bill-result-header">

                <div class="bill-result-icon">
                    <i class="fa-solid ${config.icon}"></i>
                </div>


                <div>
                    <p class="bill-result-eyebrow">
                        TAGIHAN DITEMUKAN
                    </p>

                    <h3>
                        ${Utils.escapeHTML(
                            config.name
                        )}
                    </h3>

                    <p>
                        Periksa detail tagihan sebelum melanjutkan.
                    </p>
                </div>


                <span class="bill-unpaid-badge">
                    Belum Lunas
                </span>

            </div>


            <div class="bill-customer-card">

                <div>
                    <span>Nama Pelanggan</span>

                    <strong>
                        ${Utils.escapeHTML(
                            bill.name
                            ?? bill.customerName
                            ?? "-"
                        )}
                    </strong>
                </div>


                <div>
                    <span>Nomor Pelanggan</span>

                    <strong>
                        ${Utils.escapeHTML(
                            bill.customerId
                        )}
                    </strong>
                </div>

            </div>


            <div class="bill-detail-grid">

                ${providerRow}


                <div class="bill-detail-item">
                    <span>Alamat / Lokasi</span>

                    <strong>
                        ${Utils.escapeHTML(
                            bill.address || "-"
                        )}
                    </strong>
                </div>


                <div class="bill-detail-item">
                    <span>Periode / Kegiatan</span>

                    <strong>
                        ${Utils.escapeHTML(
                            bill.period || "-"
                        )}
                    </strong>
                </div>


                <div class="bill-detail-item">
                    <span>Jatuh Tempo</span>

                    <strong>
                        ${
                            bill.dueDate
                                ? Utils.formatDate(
                                    bill.dueDate
                                )
                                : "-"
                        }
                    </strong>
                </div>


                <div class="bill-detail-item">
                    <span>Tagihan Pokok</span>

                    <strong>
                        ${Utils.formatRupiah(
                            Number(
                                bill.amount || 0
                            )
                        )}
                    </strong>
                </div>


                <div class="bill-detail-item">
                    <span>Denda</span>

                    <strong>
                        ${Utils.formatRupiah(
                            Number(
                                bill.penalty || 0
                            )
                        )}
                    </strong>
                </div>

            </div>


            <div class="bill-total-card">

                <div>
                    <span>Total Tagihan</span>

                    <p>
                        Tagihan pokok + denda
                    </p>
                </div>


                <strong>
                    ${Utils.formatRupiah(
                        total
                    )}
                </strong>

            </div>


            ${promoResult}


            <div class="bill-result-actions">

                <button
                    type="button"
                    id="checkAnotherBillButton"
                    class="secondary-action-button"
                >
                    <i class="fa-solid fa-rotate"></i>

                    Cek Tagihan Lain
                </button>


                <button
                    type="button"
                    id="payBillNowButton"
                    class="primary-action-button"
                >
                    <i class="fa-solid fa-credit-card"></i>

                    Bayar Sekarang
                </button>


                <button
                    type="button"
                    id="closeBillResultButton"
                    class="secondary-action-button"
                >
                    Tutup
                </button>

            </div>
        `;


        this.billResultSection
            .classList
            .remove("hidden");


        const checkAnotherButton =
            document.getElementById(
                "checkAnotherBillButton"
            );


        if (checkAnotherButton) {
            checkAnotherButton.addEventListener(
                "click",
                () => {
                    this.resetForm();
                }
            );
        }


        const payButton =
            document.getElementById(
                "payBillNowButton"
            );


        if (payButton) {
            payButton.addEventListener(
                "click",
                () => {
                    this.openPaymentSection();
                }
            );
        }


        const closeButton =
            document.getElementById(
                "closeBillResultButton"
            );


        if (closeButton) {
            closeButton.addEventListener(
                "click",
                () => {
                    this.resetForm();
                }
            );
        }


        window.setTimeout(
            () => {
                this.billResultSection
                    .scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
            },
            100
        );
    },


    /* =====================================================
       OPEN PAYMENT
    ===================================================== */

    openPaymentSection() {
        if (!this.currentBill) {
            UI.showToast(
                "Silakan cek tagihan terlebih dahulu.",
                "error"
            );

            return;
        }


        this.selectedPaymentMethod = null;


        this.stopQrisTimer();


        this.paymentMethodButtons.forEach((button) => {
            button.classList.remove(
                "payment-method-active"
            );

            button.setAttribute(
                "aria-pressed",
                "false"
            );
        });


        if (this.paymentMethodDetail) {
            this.paymentMethodDetail.innerHTML =
                "";

            this.paymentMethodDetail.classList.add(
                "hidden"
            );
        }


        if (this.processBillPaymentButton) {
            this.processBillPaymentButton.disabled =
                true;
        }


        const total =
            this.getCurrentBillTotal();


        if (this.billPaymentTotal) {
            this.billPaymentTotal.textContent =
                Utils.formatRupiah(
                    total
                );
        }


        if (this.billPaymentSection) {
            this.billPaymentSection
                .classList
                .remove("hidden");


            window.setTimeout(
                () => {
                    this.billPaymentSection
                        .scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                },
                100
            );
        }
    },


    /* =====================================================
       CLOSE PAYMENT
    ===================================================== */

    closePaymentSection() {
        this.stopQrisTimer();


        this.selectedPaymentMethod =
            null;


        if (this.paymentMethodDetail) {
            this.paymentMethodDetail.innerHTML =
                "";

            this.paymentMethodDetail.classList.add(
                "hidden"
            );
        }


        this.paymentMethodButtons.forEach((button) => {
            button.classList.remove(
                "payment-method-active"
            );

            button.setAttribute(
                "aria-pressed",
                "false"
            );
        });


        if (this.processBillPaymentButton) {
            this.processBillPaymentButton.disabled =
                true;
        }


        if (this.billPaymentSection) {
            this.billPaymentSection.classList.add(
                "hidden"
            );
        }
    },


    /* =====================================================
       SELECT PAYMENT METHOD
    ===================================================== */

    selectPaymentMethod(method) {
        if (!this.currentBill) {
            return;
        }


        const validMethods = [
            "virtual-account",
            "qris",
            "teller"
        ];


        if (!validMethods.includes(method)) {
            return;
        }


        this.stopQrisTimer();


        this.selectedPaymentMethod =
            method;


        this.paymentMethodButtons.forEach((button) => {
            const active =
                button.dataset.paymentMethod
                === method;


            button.classList.toggle(
                "payment-method-active",
                active
            );


            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });


        this.renderPaymentMethodDetail();


        if (this.processBillPaymentButton) {
            this.processBillPaymentButton.disabled =
                false;
        }
    },


    /* =====================================================
       RENDER PAYMENT DETAIL
    ===================================================== */

    renderPaymentMethodDetail() {
        if (
            !this.selectedPaymentMethod
            || !this.currentBill
            || !this.paymentMethodDetail
        ) {
            return;
        }


        const total =
            this.getCurrentBillTotal();


        if (
            this.selectedPaymentMethod
            === "virtual-account"
        ) {
            const vaNumber =
                Utils.generateVirtualAccount();


            this.paymentMethodDetail.innerHTML = `
                <div class="payment-detail-heading">

                    <div>
                        <span class="payment-detail-icon">
                            <i class="fa-solid fa-building-columns"></i>
                        </span>

                        <div>
                            <h4>Virtual Account</h4>

                            <p>
                                Transfer sesuai total pembayaran.
                            </p>
                        </div>
                    </div>


                    <span class="payment-ready-badge">
                        Siap Dibayar
                    </span>

                </div>


                <div class="virtual-account-box">

                    <span>
                        Nomor Virtual Account
                    </span>


                    <strong>
                        ${vaNumber}
                    </strong>


                    <button
                        type="button"
                        id="copyVaButton"
                        class="copy-payment-button"
                    >
                        <i class="fa-regular fa-copy"></i>

                        Salin Nomor VA
                    </button>

                </div>


                <div class="payment-bank-list">

                    <span>Bank yang tersedia:</span>

                    <div>
                        <strong>BCA</strong>
                        <strong>BNI</strong>
                        <strong>Mandiri</strong>
                    </div>

                </div>


                <div class="payment-instruction-box">

                    <strong>
                        Instruksi Pembayaran
                    </strong>


                    <ol>
                        <li>
                            Buka mobile banking atau ATM.
                        </li>

                        <li>
                            Pilih menu Transfer / Virtual Account.
                        </li>

                        <li>
                            Masukkan nomor Virtual Account.
                        </li>

                        <li>
                            Pastikan nominal pembayaran
                            ${Utils.formatRupiah(total)}.
                        </li>

                        <li>
                            Konfirmasi transaksi simulasi.
                        </li>
                    </ol>

                </div>
            `;


            this.paymentMethodDetail
                .classList
                .remove("hidden");


            const copyButton =
                document.getElementById(
                    "copyVaButton"
                );


            if (copyButton) {
                copyButton.addEventListener(
                    "click",
                    async () => {
                        try {
                            await navigator.clipboard
                                .writeText(
                                    vaNumber
                                );


                            UI.showToast(
                                "Nomor Virtual Account berhasil disalin.",
                                "success"
                            );

                        } catch {
                            UI.showToast(
                                `Nomor VA: ${vaNumber}`,
                                "info"
                            );
                        }
                    }
                );
            }


            return;
        }


        if (
            this.selectedPaymentMethod
            === "qris"
        ) {
            const qrisCode =
                `ALDISPAYMENT-${Date.now()}-${total}`;


            this.paymentMethodDetail.innerHTML = `
                <div class="payment-detail-heading">

                    <div>
                        <span class="payment-detail-icon">
                            <i class="fa-solid fa-qrcode"></i>
                        </span>

                        <div>
                            <h4>Pembayaran QRIS</h4>

                            <p>
                                QR berlaku selama 5 menit.
                            </p>
                        </div>
                    </div>


                    <span class="payment-ready-badge">
                        Menunggu Pembayaran
                    </span>

                </div>


                <div class="qris-payment-layout">

                    <div
                        id="qrisCodeContainer"
                        class="qris-code-container"
                    ></div>


                    <div class="qris-payment-information">

                        <span>
                            Total Pembayaran
                        </span>


                        <strong>
                            ${Utils.formatRupiah(total)}
                        </strong>


                        <p>
                            Scan QR menggunakan aplikasi pembayaran yang mendukung QRIS.
                        </p>


                        <div class="qris-countdown-box">

                            <i class="fa-regular fa-clock"></i>


                            <span>
                                Berlaku:

                                <strong id="qrisCountdown">
                                    05:00
                                </strong>
                            </span>

                        </div>

                    </div>

                </div>
            `;


            this.paymentMethodDetail
                .classList
                .remove("hidden");


            const qrisContainer =
                document.getElementById(
                    "qrisCodeContainer"
                );


            if (
                typeof QRCode !== "undefined"
                && qrisContainer
            ) {
                new QRCode(
                    qrisContainer,
                    {
                        text: qrisCode,
                        width: 190,
                        height: 190
                    }
                );

            } else if (qrisContainer) {
                qrisContainer.innerHTML = `
                    <div class="qris-placeholder">

                        <i class="fa-solid fa-qrcode"></i>

                        <span>
                            QRIS Simulasi
                        </span>

                    </div>
                `;
            }


            this.startQrisTimer();


            return;
        }


        const paymentCode =
            Utils.generatePaymentCode();


        this.paymentMethodDetail.innerHTML = `
            <div class="payment-detail-heading">

                <div>
                    <span class="payment-detail-icon">
                        <i class="fa-solid fa-store"></i>
                    </span>

                    <div>
                        <h4>Teller / Kasir</h4>

                        <p>
                            Tunjukkan kode pembayaran kepada petugas.
                        </p>
                    </div>
                </div>


                <span class="payment-ready-badge">
                    Siap Dibayar
                </span>

            </div>


            <div class="virtual-account-box">

                <span>
                    Kode Pembayaran
                </span>


                <strong>
                    ${paymentCode}
                </strong>

            </div>


            <div class="payment-location-grid">

                <article>
                    <i class="fa-solid fa-building"></i>

                    <div>
                        <strong>
                            Kantor Aldispayment BSD
                        </strong>

                        <p>
                            Serpong, Tangerang Selatan
                        </p>
                    </div>
                </article>


                <article>
                    <i class="fa-solid fa-store"></i>

                    <div>
                        <strong>
                            Kasir Mitra Pamulang
                        </strong>

                        <p>
                            Pamulang, Tangerang Selatan
                        </p>
                    </div>
                </article>


                <article>
                    <i class="fa-solid fa-shop"></i>

                    <div>
                        <strong>
                            Payment Point Ciputat
                        </strong>

                        <p>
                            Ciputat, Tangerang Selatan
                        </p>
                    </div>
                </article>

            </div>
        `;


        this.paymentMethodDetail
            .classList
            .remove("hidden");
    },


    /* =====================================================
       QRIS TIMER
    ===================================================== */

    startQrisTimer() {
        this.stopQrisTimer();


        this.qrisSecondsRemaining =
            300;


        const updateCountdown =
            () => {
                const countdownElement =
                    document.getElementById(
                        "qrisCountdown"
                    );


                if (!countdownElement) {
                    this.stopQrisTimer();

                    return;
                }


                const minutes =
                    Math.floor(
                        this.qrisSecondsRemaining
                        / 60
                    );


                const seconds =
                    this.qrisSecondsRemaining
                    % 60;


                countdownElement.textContent =
                    `${String(minutes).padStart(2, "0")}:`
                    +
                    `${String(seconds).padStart(2, "0")}`;


                if (
                    this.qrisSecondsRemaining
                    <= 0
                ) {
                    this.stopQrisTimer();


                    if (
                        this.processBillPaymentButton
                    ) {
                        this.processBillPaymentButton
                            .disabled = true;
                    }


                    UI.showToast(
                        "Kode QRIS telah kedaluwarsa. Pilih ulang metode QRIS.",
                        "warning"
                    );


                    return;
                }


                this.qrisSecondsRemaining -=
                    1;
            };


        updateCountdown();


        this.qrisTimer =
            window.setInterval(
                updateCountdown,
                1000
            );
    },


    stopQrisTimer() {
        if (this.qrisTimer) {
            window.clearInterval(
                this.qrisTimer
            );

            this.qrisTimer = null;
        }
    },


    /* =====================================================
       PROCESS PAYMENT
    ===================================================== */

    async processPayment() {
    if (this.isProcessingPayment) {
        return;
    }

    if (!this.currentBill) {
        UI.showToast(
            "Data tagihan tidak tersedia.",
            "error"
        );

        return;
    }

    if (!this.selectedPaymentMethod) {
        UI.showToast(
            "Pilih metode pembayaran terlebih dahulu.",
            "warning"
        );

        return;
    }


    const amount =
        this.getCurrentBillTotal();


    const currentBalance =
        Number(
            StorageService.getBalance()
        );


    if (currentBalance < amount) {
        UI.showToast(
            "Saldo simulasi tidak cukup.",
            "error"
        );

        return;
    }


    /*
     * HITUNG CASHBACK PROMO.
     */

    const cashback =
        typeof calculateActivePromoCashback
            === "function"
            ? calculateActivePromoCashback(
                this.selectedCategory,
                amount
            )
            : 0;


    const promo =
        typeof getActivePromo === "function"
            ? getActivePromo()
            : null;


    this.isProcessingPayment = true;


    if (this.processBillPaymentButton) {
        this.processBillPaymentButton.disabled =
            true;
    }


    UI.showLoading(
        "Memproses Pembayaran",
        "Mohon tunggu sebentar."
    );


    let paymentCompleted = false;


    const originalTransactions =
        StorageService
            .getTransactions()
            .slice();


    const originalRewardPoint =
        Number(
            StorageService.getRewardPoint()
        );
    const originalBillPaidStatus =
    StorageService.isBillPaid(
        this.selectedCategory,
        this.currentBill.customerId
    );

let billWasMarkedAsPaid =
    false;


    try {
        /*
         * SIMULASI PAYMENT GATEWAY.
         */

        await Utils.delay(1000);


        const transaction = {
            id:
                Utils.generateTransactionId(),

            service:
                this.categoryConfig[
                    this.selectedCategory
                ].name,

            category:
                this.selectedCategory,

            customerName:
                this.currentBill.name
                ?? this.currentBill.customerName
                ?? "-",

            customerId:
                this.currentBill.customerId,

            paymentMethod:
                this.selectedPaymentMethod,

            amount:
                amount,

            promoId:
                cashback > 0
                    ? promo?.id ?? null
                    : null,

            promoName:
                cashback > 0
                    ? promo?.name ?? null
                    : null,

            cashback:
                cashback,

            status:
                "success",

            createdAt:
                new Date().toISOString()
        };


        /*
         * SIMPAN TRANSAKSI.
         */

        const savedTransaction =
            StorageService.addTransaction(
                transaction
            );


        if (!savedTransaction) {
            throw new Error(
                "Gagal menyimpan transaksi."
            );
        }


        /*
         * UPDATE SALDO.
         *
         * SALDO AKHIR =
         * SALDO - TAGIHAN + CASHBACK
         */

        const finalBalance =
            currentBalance
            - amount
            + cashback;


        const balanceSaved =
            StorageService.setBalance(
                finalBalance
            );


        if (!balanceSaved) {
            throw new Error(
                "Gagal memperbarui saldo."
            );
        }


        /*
         * UPDATE REWARD POINT.
         */

        const earnedRewardPoint =
            Math.floor(
                amount / 10000
            );


        const rewardSaved =
            StorageService.setRewardPoint(
                originalRewardPoint
                + earnedRewardPoint
            );


        if (!rewardSaved) {
            throw new Error(
                "Gagal memperbarui reward point."
            );
        }


        /*
         * TANDAI TAGIHAN LUNAS.
         */

        const billMarkedAsPaid =
    StorageService.markBillAsPaid(
        this.selectedCategory,
        this.currentBill.customerId
    );


if (billMarkedAsPaid === false) {
    throw new Error(
        "Gagal menyimpan status tagihan lunas."
    );
}


billWasMarkedAsPaid =
    true;


/*
 * TRANSAKSI SUDAH SELESAI.
 *
 * WAJIB DISET TRUE SETELAH:
 * - TRANSAKSI TERSIMPAN
 * - SALDO DIPERBARUI
 * - REWARD POINT DIPERBARUI
 * - STATUS TAGIHAN LUNAS TERSIMPAN
 */

paymentCompleted =
    true;


/*
 * HENTIKAN TIMER QRIS.
 */

this.stopQrisTimer();


/*
 * SIMPAN DATA TRANSAKSI UNTUK STRUK
 * SEBELUM STATE HALAMAN DIBERSIHKAN.
 */

const completedTransaction = {
    ...transaction
};


/*
 * REFRESH APLIKASI.
 *
 * ERROR REFRESH TIDAK BOLEH
 * MENGGAGALKAN TAMPILAN STRUK.
 */

try {
    if (
        typeof synchronizeAfterTransaction
        === "function"
    ) {
        synchronizeAfterTransaction();

    } else if (
        typeof refreshApplicationState
        === "function"
    ) {
        refreshApplicationState();
    }

} catch (refreshError) {
    console.error(
        "BillsModule: Gagal refresh UI setelah transaksi.",
        refreshError
    );
}


/*
 * TUTUP LOADING.
 */

UI.hideLoading();


/*
 * TAMPILKAN STRUK.
 *
 * ERROR TAMPILAN STRUK TIDAK BOLEH
 * MENGUBAH STATUS TRANSAKSI YANG
 * SUDAH BERHASIL.
 */

try {
    this.showPaymentReceipt(
        completedTransaction
    );

} catch (receiptError) {
    console.error(
        "BillsModule: Transaksi berhasil, tetapi struk gagal ditampilkan.",
        receiptError
    );

    UI.showToast(
        "Pembayaran berhasil, tetapi struk gagal ditampilkan. Silakan cek Riwayat Transaksi.",
        "warning"
    );

    this.finishSuccessfulPayment(
        "history",
        false
    );
}

return;


    } catch (error) {
        console.error(
            "BillsModule: Gagal memproses pembayaran.",
            error
        );


        /*
         * ROLLBACK JIKA TRANSAKSI
         * BELUM SELESAI.
         */

        if (!paymentCompleted) {
            StorageService.saveTransactions(
                originalTransactions
            );


            StorageService.setBalance(
                currentBalance
            );


            StorageService.setRewardPoint(
                originalRewardPoint
            );


            if (
    billWasMarkedAsPaid
    && !originalBillPaidStatus
    && typeof StorageService
        .unmarkBillAsPaid
        === "function"
) {
    StorageService.unmarkBillAsPaid(
        this.selectedCategory,
        this.currentBill.customerId
    );
}
        }


        UI.hideLoading();


        if (!paymentCompleted) {
            UI.showToast(
                "Pembayaran gagal diproses.",
                "error"
            );
        }


    } finally {
        this.isProcessingPayment = false;


        if (
            this.processBillPaymentButton
            && !paymentCompleted
        ) {
            this.processBillPaymentButton.disabled =
                false;
        }
    }
},


/* =====================================================
   SHOW PAYMENT RECEIPT
   BERLAKU UNTUK:
   PLN / PDAM / INTERNET / SEMINAR
===================================================== */

showPaymentReceipt(transaction) {
    const cashback =
        Number(transaction.cashback || 0);

    const remainingBalance =
        Number(StorageService.getBalance());

    const category =
        transaction.category
        || this.selectedCategory
        || "pln";

    const config =
        this.categoryConfig[category]
        || {
            name:
                transaction.service
                || "Pembayaran Tagihan",

            shortName:
                "Tagihan",

            icon:
                "fa-file-invoice-dollar"
        };


    const paymentMethodNames = {
        "virtual-account":
            "Virtual Account",

        qris:
            "QRIS",

        teller:
            "Teller / Kasir"
    };


    const paymentMethodName =
        paymentMethodNames[
            transaction.paymentMethod
        ]
        || transaction.paymentMethod
        || "-";


    const formattedDate =
        this.formatReceiptDate(
            transaction.createdAt
        );


    const cashbackInformation =
        cashback > 0
            ? `
                <div>
                    <span>
                        Promo Digunakan
                    </span>

                    <strong>
                        ${Utils.escapeHTML(
                            transaction.promoName
                            || "Promo Cashback"
                        )}
                    </strong>
                </div>


                <div>
                    <span>
                        Cashback Diperoleh
                    </span>

                    <strong>
                        + ${Utils.formatRupiah(
                            cashback
                        )}
                    </strong>
                </div>
            `
            : "";


    UI.openModal({
        title:
            "Pembayaran Berhasil",

        subtitle:
            `${config.shortName} berhasil dibayar dan transaksi telah disimpan.`,

        body: `
            <div
                id="billPaymentReceipt"
                class="bill-payment-receipt"
            >

                <div class="receipt-success-icon">
                    <i
                        class="fa-solid fa-check"
                        aria-hidden="true"
                    ></i>
                </div>


                <div class="receipt-title">

                    <h3>
                        ${Utils.escapeHTML(
                            config.shortName
                        )}
                        Berhasil Dibayar
                    </h3>


                    <p>
                        Pembayaran telah berhasil diproses
                        dan tersimpan pada riwayat transaksi.
                    </p>

                </div>


                <div class="receipt-detail-list">

                    <div>
                        <span>
                            ID Transaksi
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.id
                                || "-"
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Layanan
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.service
                                || config.name
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Nama Pelanggan
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.customerName
                                || "-"
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Nomor Pelanggan
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.customerId
                                || "-"
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Metode Pembayaran
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                paymentMethodName
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Total Pembayaran
                        </span>

                        <strong>
                            ${Utils.formatRupiah(
                                Number(
                                    transaction.amount
                                    || 0
                                )
                            )}
                        </strong>
                    </div>


                    ${cashbackInformation}


                    <div>
                        <span>
                            Sisa Saldo Simulasi
                        </span>

                        <strong>
                            ${Utils.formatRupiah(
                                remainingBalance
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Waktu Pembayaran
                        </span>

                        <strong>
                            ${Utils.escapeHTML(
                                formattedDate
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>
                            Status
                        </span>

                        <strong>
                            BERHASIL
                        </strong>
                    </div>

                </div>

            </div>
        `,


        footer: `
            <button
                type="button"
                id="printBillReceiptButton"
                class="secondary-action-button"
            >
                <i
                    class="fa-solid fa-print"
                    aria-hidden="true"
                ></i>

                Cetak Struk
            </button>


            <button
                type="button"
                id="viewBillHistoryButton"
                class="secondary-action-button"
            >
                <i
                    class="fa-solid fa-clock-rotate-left"
                    aria-hidden="true"
                ></i>

                Lihat Riwayat
            </button>


            <button
                type="button"
                id="closeBillReceiptButton"
                class="primary-action-button"
            >
                <i
                    class="fa-solid fa-xmark"
                    aria-hidden="true"
                ></i>

                Tutup
            </button>
        `,


        /*
         * JIKA USER MENUTUP MODAL MELALUI:
         *
         * - TOMBOL X
         * - KLIK BACKDROP
         * - TOMBOL ESCAPE
         *
         * RESET TAGIHAN DAN KEMBALI
         * KE DASHBOARD.
         */

        onClose: () => {
            this.finishSuccessfulPayment(
                "dashboard",
                false
            );
        }
    });


    /*
     * AMBIL TOMBOL SETELAH
     * MODAL SELESAI DIRENDER.
     */

    const printButton =
        document.getElementById(
            "printBillReceiptButton"
        );


    const historyButton =
        document.getElementById(
            "viewBillHistoryButton"
        );


    const closeButton =
        document.getElementById(
            "closeBillReceiptButton"
        );


    /*
     * CETAK STRUK.
     */

    if (printButton) {
        printButton.addEventListener(
            "click",
            () => {
                this.printPaymentReceipt(
                    transaction
                );
            }
        );
    }


    /*
     * BUKA RIWAYAT.
     */

    if (historyButton) {
        historyButton.addEventListener(
            "click",
            () => {
                this.finishSuccessfulPayment(
                    "history",
                    true
                );
            }
        );
    }


    /*
     * TUTUP DAN KEMBALI KE DASHBOARD.
     */

    if (closeButton) {
        closeButton.addEventListener(
            "click",
            () => {
                this.finishSuccessfulPayment(
                    "dashboard",
                    true
                );
            }
        );
    }
},


/* =====================================================
   FORMAT TANGGAL STRUK
===================================================== */

formatReceiptDate(dateValue) {
    if (!dateValue) {
        return "-";
    }

    const date =
        new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "-";
    }

    return new Intl.DateTimeFormat(
        "id-ID",
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }
    ).format(date);
},


/* =====================================================
   SELESAIKAN PEMBAYARAN BERHASIL

   DIGUNAKAN SEMUA KATEGORI TAGIHAN
===================================================== */

finishSuccessfulPayment(
    destination = "dashboard",
    shouldCloseModal = true
) {
    /*
     * JIKA DIPANGGIL DARI TOMBOL
     * FOOTER, TUTUP MODAL TANPA
     * MENJALANKAN CALLBACK onClose.
     */

    if (
        shouldCloseModal
        && UI.isModalOpen()
    ) {
        UI.closeModal({
            executeCallback: false
        });
    }


    /*
     * RESET HALAMAN TAGIHAN.
     */

    this.resetForm();


    /*
     * HAPUS PROMO AKTIF.
     */

    if (
        typeof clearActivePromo
        === "function"
    ) {
        clearActivePromo();
    }


    /*
     * REFRESH APLIKASI.
     */

    if (
        typeof refreshApplicationUI
        === "function"
    ) {
        refreshApplicationUI();
    }


    /*
     * REFRESH NOTIFIKASI.
     */

    if (
        typeof renderNotifications
        === "function"
    ) {
        renderNotifications();
    }


    /*
     * PINDAH HALAMAN.
     */

    if (
        typeof navigateToPage
        === "function"
    ) {
        navigateToPage(destination);
    }
},


/* =====================================================
   CETAK STRUK PEMBAYARAN

   DIGUNAKAN SEMUA KATEGORI TAGIHAN
===================================================== */

printPaymentReceipt(transaction) {
    const receipt =
        document.getElementById(
            "billPaymentReceipt"
        );

    if (!receipt) {
        UI.showToast(
            "Struk pembayaran tidak ditemukan.",
            "error"
        );

        return;
    }


    const printWindow =
        window.open(
            "",
            "_blank",
            "width=900,height=800"
        );


    if (!printWindow) {
        UI.showToast(
            "Popup browser diblokir. Izinkan popup untuk mencetak struk.",
            "warning"
        );

        return;
    }


    const serviceName =
        Utils.escapeHTML(
            transaction.service
            || "Pembayaran Tagihan"
        );


    printWindow.document.open();


    printWindow.document.write(`
        <!DOCTYPE html>

        <html lang="id">

        <head>
            <meta charset="UTF-8">

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            >

            <title>
                Bukti Pembayaran
            </title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    padding: 32px;

                    font-family:
                        Arial,
                        Helvetica,
                        sans-serif;

                    color: #1e293b;

                    background: #ffffff;
                }

                .print-receipt-wrapper {
                    width: 100%;

                    max-width: 760px;

                    margin: 0 auto;
                }

                .print-brand {
                    margin-bottom: 24px;

                    padding-bottom: 20px;

                    border-bottom:
                        2px solid #0f9f75;
                }

                .print-brand h1 {
                    margin: 0 0 6px;

                    font-size: 26px;
                }

                .print-brand p {
                    margin: 0;

                    color: #64748b;

                    font-size: 13px;
                }

                .receipt-success-icon {
                    width: 64px;
                    height: 64px;

                    margin: 0 auto 18px;

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    border-radius: 50%;

                    background: #d1fae5;

                    color: #059669;

                    font-size: 30px;
                }

                .receipt-title {
                    margin-bottom: 24px;

                    text-align: center;
                }

                .receipt-title h3 {
                    margin: 0 0 8px;

                    font-size: 24px;
                }

                .receipt-title p {
                    margin: 0;

                    color: #64748b;

                    line-height: 1.6;
                }

                .receipt-detail-list {
                    display: grid;

                    grid-template-columns:
                        repeat(
                            2,
                            minmax(0, 1fr)
                        );

                    gap: 12px;
                }

                .receipt-detail-list > div {
                    padding: 16px;

                    border:
                        1px solid #e2e8f0;

                    border-radius: 12px;

                    background: #f8fafc;
                }

                .receipt-detail-list span {
                    display: block;

                    margin-bottom: 7px;

                    color: #64748b;

                    font-size: 12px;
                }

                .receipt-detail-list strong {
                    display: block;

                    font-size: 14px;

                    overflow-wrap: anywhere;
                }

                .print-footer {
                    margin-top: 24px;

                    padding-top: 16px;

                    border-top:
                        1px solid #e2e8f0;

                    color: #64748b;

                    text-align: center;

                    font-size: 12px;
                }

                @media print {
                    body {
                        padding: 0;
                    }

                    @page {
                        size: A4;

                        margin: 15mm;
                    }
                }
            </style>
        </head>


        <body>

            <div class="print-receipt-wrapper">

                <div class="print-brand">

                    <h1>
                        Aldispayment
                    </h1>

                    <p>
                        Bukti Pembayaran
                        ${serviceName}
                    </p>

                </div>


                ${receipt.outerHTML}


                <div class="print-footer">

                    Bukti transaksi simulasi Aldispayment.

                </div>

            </div>

        </body>

        </html>
    `);


    printWindow.document.close();


    printWindow.focus();


    window.setTimeout(
        () => {
            printWindow.print();

            printWindow.close();
        },
        500
    );
},


    /* =====================================================
       HIDE RESULT
    ===================================================== */

    hideBillResult() {
        if (!this.billResultSection) {
            return;
        }


        this.billResultSection.classList.add(
            "hidden"
        );


        if (this.billResultContent) {
            this.billResultContent.innerHTML =
                "";
        }
    },


    /* =====================================================
       RESET FORM
    ===================================================== */

    resetForm() {
        this.closePaymentSection();


        this.currentBill =
            null;


        this.selectedPaymentMethod =
            null;


        this.isProcessingPayment =
            false;


        if (this.billNumberInput) {
            this.billNumberInput.value =
                "";
        }


        if (
            this.billNumberInput
            && this.billNumberError
        ) {
            UI.clearFieldError(
                this.billNumberInput,
                this.billNumberError
            );
        }


        this.hideBillResult();


        /*
         * JIKA PROMO MASIH AKTIF,
         * BANNER KEMBALI KE STATUS
         * MENUNGGU TAGIHAN.
         */

        if (
            typeof renderActivePromoInformation
            === "function"
        ) {
            renderActivePromoInformation(
                this.selectedCategory,
                0
            );
        }


        if (this.billNumberInput) {
            this.billNumberInput.focus();
        }
    },


    /* =====================================================
       SHOW VIEW
    ===================================================== */

    showView() {
        /*
         * REFRESH BANNER PROMO SETIAP
         * HALAMAN BILLS DIBUKA.
         */

        if (
            typeof renderActivePromoInformation
            === "function"
        ) {
            if (this.currentBill) {
                renderActivePromoInformation(
                    this.selectedCategory,
                    this.getCurrentBillTotal()
                );

            } else {
                renderActivePromoInformation(
                    this.selectedCategory,
                    0
                );
            }
        }


        if (
            this.billNumberInput
            && typeof this.billNumberInput.focus
                === "function"
        ) {
            window.setTimeout(
                () => {
                    this.billNumberInput.focus();
                },
                50
            );
        }
    }
};


console.log(
    "BillsModule Part 3A berhasil dimuat."
);
