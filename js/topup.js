"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 5C - TOPUP MODULE
========================================================= */

const TopupModule = {
    topupPage: null,

    phoneForm: null,
    phoneInput: null,
    phoneError: null,
    detectedProviderBadge: null,

    providerCards: [],
    productTabs: [],

    pulsaProducts: null,
    dataProducts: null,
    dataPackageGrid: null,

    customNominalButton: null,
    customNominalSection: null,
    customNominalInput: null,

    previewSection: null,
    previewContent: null,
    resetButton: null,
    continuePaymentButton: null,

    paymentSection: null,
    paymentTotal: null,
    processPaymentButton: null,

    currentProvider: null,
    currentProductType: "pulsa",
    selectedProduct: null,
    selectedPaymentMethod: null,
    qrisCountdownInterval: null,
    isProcessingPayment: false,

    initialize() {
        this.cacheElements();

        if (!this.topupPage) {
            console.warn(
                "TopupModule: #topupPage tidak ditemukan."
            );

            return;
        }

        this.bindEvents();
        this.resetState();

        console.log(
    "TopupModule Part 5F berhasil dimuat."
);
    },


    /* =====================================================
       CACHE ELEMENTS
    ===================================================== */

    cacheElements() {
        this.topupPage =
            document.getElementById("topupPage");

        this.phoneForm =
            document.getElementById("topupPhoneForm");

        this.phoneInput =
            document.getElementById("topupPhoneInput");

        this.phoneError =
            document.getElementById("topupPhoneError");

        this.detectedProviderBadge =
            document.getElementById(
                "topupDetectedProvider"
            );

        this.providerCards = [
            ...document.querySelectorAll(
                ".topup-provider-card"
            )
        ];

        this.productTabs = [
            ...document.querySelectorAll(
                ".topup-product-tab"
            )
        ];

        this.pulsaProducts =
            document.getElementById(
                "topupPulsaProducts"
            );

        this.dataProducts =
            document.getElementById(
                "topupDataProducts"
            );

        this.dataPackageGrid =
            document.getElementById(
                "topupDataPackageGrid"
            );

        this.customNominalButton =
            document.getElementById(
                "topupCustomNominalButton"
            );

        this.customNominalSection =
            document.getElementById(
                "topupCustomNominalSection"
            );

        this.customNominalInput =
            document.getElementById(
                "topupCustomNominalInput"
            );

        this.previewSection =
            document.getElementById(
                "topupPreviewSection"
            );

        this.previewContent =
            document.getElementById(
                "topupPreviewContent"
            );

        this.resetButton =
            document.getElementById(
                "topupResetButton"
            );

        this.continuePaymentButton =
            document.getElementById(
                "topupContinuePaymentButton"
            );

        this.paymentSection =
            document.getElementById(
                "topupPaymentSection"
            );

        this.paymentTotal =
            document.getElementById(
                "topupPaymentTotal"
            );

        this.processPaymentButton =
            document.getElementById(
                "processTopupPaymentButton"
            );

        this.paymentDetail =
    document.getElementById(
        "topupPaymentDetail"
    );

this.paymentMethodCards = [
    ...document.querySelectorAll(
        ".topup-payment-method"
    )
];
    },


    /* =====================================================
       EVENTS
    ===================================================== */

    bindEvents() {
        this.phoneForm.addEventListener(
            "submit",
            (event) => {
                event.preventDefault();
            }
        );


        this.phoneInput.addEventListener(
            "input",
            () => {
                this.handlePhoneInput();
            }
        );


        this.providerCards.forEach((card) => {
            card.addEventListener(
                "click",
                () => {
                    this.handleProviderCardClick(
                        card.dataset.provider
                    );
                }
            );
        });


        this.productTabs.forEach((tab) => {
            tab.addEventListener(
                "click",
                () => {
                    this.switchProductType(
                        tab.dataset.topupProduct
                    );
                }
            );
        });


        document.addEventListener(
            "click",
            (event) => {
                const nominalCard =
                    event.target.closest(
                        ".topup-nominal-card[data-pulsa-nominal]"
                    );

                if (nominalCard) {
                    this.selectPulsaProduct(
                        nominalCard
                    );
                }


                const dataCard =
                    event.target.closest(
                        ".topup-data-package-card"
                    );

                if (dataCard) {
                    this.selectDataPackage(
                        dataCard
                    );
                }
            }
        );


        this.customNominalButton.addEventListener(
            "click",
            () => {
                this.openCustomNominal();
            }
        );


        this.customNominalInput.addEventListener(
            "input",
            () => {
                this.handleCustomNominal();
            }
        );


        this.resetButton.addEventListener(
            "click",
            () => {
                this.resetOrder();
            }
        );


        this.continuePaymentButton.addEventListener(
            "click",
            () => {
                this.showPaymentSection();
            }
        );

        this.paymentMethodCards.forEach((card) => {
    card.addEventListener("click", () => {
        this.selectPaymentMethod(
            card.dataset.topupPaymentMethod
        );
    });
});


this.processPaymentButton.addEventListener(
    "click",
    () => {
        this.handleProcessPayment();
    }
);
    },


    /* =====================================================
       PHONE & PROVIDER
    ===================================================== */

    normalizePhoneNumber(value) {
        return String(value || "")
            .replace(/\D/g, "")
            .slice(0, 13);
    },


    validatePhoneNumber(phoneNumber) {
        return /^08\d{8,11}$/.test(phoneNumber);
    },


    handlePhoneInput() {
        const phoneNumber =
            this.normalizePhoneNumber(
                this.phoneInput.value
            );

        this.phoneInput.value = phoneNumber;

        UI.clearFieldError(
            this.phoneInput,
            this.phoneError
        );

        this.clearSelectedProduct();

        this.selectedPaymentMethod = null;

        this.clearQrisCountdown();

        if (phoneNumber.length < 4) {
            this.clearProvider();

            return;
        }

        const provider =
            detectTopupProvider(phoneNumber);

        if (!provider) {
            this.clearProvider();

            if (phoneNumber.length >= 10) {
                UI.showFieldError(
                    this.phoneInput,
                    this.phoneError,
                    "Prefix nomor belum didukung Aldispayment."
                );
            }

            return;
        }

        this.setProvider(provider);
    },


    handleProviderCardClick(providerKey) {
        const dummyNumbers = {
            telkomsel: "081234567890",
            xl: "087812345678",
            indosat: "085712345678",
            tri: "089612345678",
            smartfren: "088812345678",
            axis: "083812345678"
        };

        this.phoneInput.value =
            dummyNumbers[providerKey];

        this.handlePhoneInput();

        this.phoneInput.focus();
    },


    setProvider(provider) {
        this.currentProvider = provider;

        this.detectedProviderBadge.textContent =
            provider.name;

        this.detectedProviderBadge.classList.remove(
            "hidden"
        );

        this.providerCards.forEach((card) => {
            card.classList.toggle(
                "active",
                card.dataset.provider === provider.key
            );
        });

        this.renderDataPackages();
    },


    clearProvider() {
        this.currentProvider = null;

        this.detectedProviderBadge.textContent =
            "Provider";

        this.detectedProviderBadge.classList.add(
            "hidden"
        );

        this.providerCards.forEach((card) => {
            card.classList.remove("active");
        });

        this.renderDataPackages();
    },


    /* =====================================================
       PRODUCT TABS
    ===================================================== */

    switchProductType(productType) {
        if (
            productType !== "pulsa"
            && productType !== "data"
        ) {
            return;
        }

        this.currentProductType = productType;

        this.productTabs.forEach((tab) => {
            tab.classList.toggle(
                "active",
                tab.dataset.topupProduct === productType
            );
        });

        this.pulsaProducts.classList.toggle(
            "hidden",
            productType !== "pulsa"
        );

        this.dataProducts.classList.toggle(
            "hidden",
            productType !== "data"
        );

        this.clearSelectedProduct();
    },


    /* =====================================================
       PULSA
    ===================================================== */

    selectPulsaProduct(card) {
        if (!this.validateCurrentPhone()) {
            return;
        }

        const nominal =
            Number(card.dataset.pulsaNominal);

        const product =
            getTopupPulsaProduct(
                this.currentProvider.key,
                nominal
            );

        if (!product) {
            UI.showToast(
                "Produk pulsa tidak ditemukan.",
                "error"
            );

            return;
        }

        this.clearProductCardSelection();

        card.classList.add("active");

        this.customNominalSection.classList.add(
            "hidden"
        );

        this.customNominalInput.value = "";

        this.selectedProduct = {
            type: "pulsa",
            id: product.id,
            name: `Pulsa ${Utils.formatRupiah(
                product.nominal
            )}`,
            nominal: product.nominal,
            price: product.price
        };

        this.renderPreview();
    },


    openCustomNominal() {
        if (!this.validateCurrentPhone()) {
            return;
        }

        this.clearProductCardSelection();

        this.customNominalButton.classList.add(
            "active"
        );

        this.customNominalSection.classList.remove(
            "hidden"
        );

        this.selectedProduct = null;

        this.hidePreview();

        this.customNominalInput.focus();
    },


    handleCustomNominal() {
        if (!this.validateCurrentPhone()) {
            return;
        }

        const nominal =
            Number(this.customNominalInput.value);

        if (
            !Number.isInteger(nominal)
            || nominal < 10000
            || nominal > 1000000
            || nominal % 1000 !== 0
        ) {
            this.selectedProduct = null;
            this.hidePreview();

            return;
        }

        this.selectedProduct = {
            type: "pulsa",
            id: `CUSTOM-PULSA-${nominal}`,
            name: `Pulsa Custom ${Utils.formatRupiah(
                nominal
            )}`,
            nominal,
            price: nominal + 1000
        };

        this.renderPreview();
    },


    /* =====================================================
       DATA PACKAGES
    ===================================================== */

    renderDataPackages() {
        if (!this.currentProvider) {
            this.dataPackageGrid.innerHTML = `
                <div class="topup-empty-product">
                    <i class="fa-solid fa-sim-card"></i>

                    <strong>
                        Masukkan nomor HP terlebih dahulu
                    </strong>

                    <p>
                        Paket data akan ditampilkan sesuai provider
                        yang terdeteksi.
                    </p>
                </div>
            `;

            return;
        }

        const packages =
            getTopupDataPackages(
                this.currentProvider.key
            );

        this.dataPackageGrid.innerHTML =
            packages
                .map((item) => {
                    return `
                        <button
                            type="button"
                            class="topup-data-package-card"
                            data-package-id="${Utils.escapeHTML(
                                item.id
                            )}"
                        >
                            <div class="topup-data-package-icon">
                                <i class="fa-solid fa-signal"></i>
                            </div>

                            <span>
                                ${Utils.escapeHTML(
                                    this.currentProvider.name
                                )}
                            </span>

                            <strong>
                                ${Utils.escapeHTML(item.name)}
                            </strong>

                            <small>
                                ${Utils.escapeHTML(item.quota)}
                                •
                                ${Utils.escapeHTML(item.validity)}
                            </small>

                            <b>
                                ${Utils.formatRupiah(item.price)}
                            </b>
                        </button>
                    `;
                })
                .join("");
    },


    selectDataPackage(card) {
        if (!this.validateCurrentPhone()) {
            return;
        }

        const packages =
            getTopupDataPackages(
                this.currentProvider.key
            );

        const product =
            packages.find(
                (item) =>
                    item.id === card.dataset.packageId
            );

        if (!product) {
            return;
        }

        this.clearProductCardSelection();

        card.classList.add("active");

        this.selectedProduct = {
            type: "data",
            id: product.id,
            name: product.name,
            quota: product.quota,
            validity: product.validity,
            price: product.price
        };

        this.renderPreview();
    },


    /* =====================================================
       VALIDATION
    ===================================================== */

    validateCurrentPhone() {
        const phoneNumber =
            this.normalizePhoneNumber(
                this.phoneInput.value
            );

        if (!this.validatePhoneNumber(phoneNumber)) {
            UI.showFieldError(
                this.phoneInput,
                this.phoneError,
                "Masukkan nomor HP valid, 10–13 digit dan diawali 08."
            );

            this.phoneInput.focus();

            return false;
        }

        if (!this.currentProvider) {
            UI.showFieldError(
                this.phoneInput,
                this.phoneError,
                "Provider nomor HP belum didukung."
            );

            return false;
        }

        UI.clearFieldError(
            this.phoneInput,
            this.phoneError
        );

        return true;
    },


    /* =====================================================
       PREVIEW
    ===================================================== */

    renderPreview() {
        if (
            !this.currentProvider
            || !this.selectedProduct
        ) {
            this.hidePreview();

            return;
        }

        const phoneNumber =
            this.normalizePhoneNumber(
                this.phoneInput.value
            );

        const productDetail =
            this.selectedProduct.type === "data"
                ? `
                    <div>
                        <span>Detail Paket</span>

                        <strong>
                            ${Utils.escapeHTML(
                                this.selectedProduct.quota
                            )}
                            •
                            ${Utils.escapeHTML(
                                this.selectedProduct.validity
                            )}
                        </strong>
                    </div>
                `
                : `
                    <div>
                        <span>Nominal Pulsa</span>

                        <strong>
                            ${Utils.formatRupiah(
                                this.selectedProduct.nominal
                            )}
                        </strong>
                    </div>
                `;

        this.previewContent.innerHTML = `
            <div class="topup-preview-grid">

                <div>
                    <span>Nomor Tujuan</span>

                    <strong>
                        ${Utils.escapeHTML(phoneNumber)}
                    </strong>
                </div>


                <div>
                    <span>Provider</span>

                    <strong>
                        ${Utils.escapeHTML(
                            this.currentProvider.name
                        )}
                    </strong>
                </div>


                <div>
                    <span>Produk</span>

                    <strong>
                        ${Utils.escapeHTML(
                            this.selectedProduct.name
                        )}
                    </strong>
                </div>


                ${productDetail}


                <div class="topup-preview-total">
                    <span>Total Pembayaran</span>

                    <strong>
                        ${Utils.formatRupiah(
                            this.selectedProduct.price
                        )}
                    </strong>
                </div>

            </div>
        `;

        this.previewSection.classList.remove(
            "hidden"
        );

        this.hidePaymentSection();

        setTimeout(() => {
            this.previewSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 100);
    },


    hidePreview() {
        this.previewSection.classList.add(
            "hidden"
        );

        this.previewContent.innerHTML = "";

        this.hidePaymentSection();
    },


    /* =====================================================
       PAYMENT SECTION
    ===================================================== */
selectPaymentMethod(method) {
    const allowedMethods = [
        "va",
        "qris",
        "teller"
    ];

    if (!allowedMethods.includes(method)) {
        return;
    }

    if (!this.selectedProduct) {
        UI.showToast(
            "Pilih produk terlebih dahulu.",
            "warning"
        );

        return;
    }

    this.clearQrisCountdown();

    this.selectedPaymentMethod = method;

    this.paymentMethodCards.forEach((card) => {
        card.classList.toggle(
            "active",
            card.dataset.topupPaymentMethod === method
        );
    });

    this.renderPaymentDetail();

    this.processPaymentButton.disabled = false;
},


renderPaymentDetail() {
    if (!this.selectedPaymentMethod) {
        this.paymentDetail.innerHTML = "";
        this.paymentDetail.classList.add("hidden");

        return;
    }

    const phoneNumber =
        this.normalizePhoneNumber(
            this.phoneInput.value
        );


    if (this.selectedPaymentMethod === "va") {
        const virtualAccount =
            this.generateVirtualAccount(phoneNumber);

        this.paymentDetail.innerHTML = `
            <div class="topup-payment-detail-card">

                <div class="topup-payment-detail-heading">
                    <div>
                        <span>VIRTUAL ACCOUNT</span>
                        <h4>Nomor Pembayaran</h4>
                    </div>

                    <i class="fa-solid fa-building-columns"></i>
                </div>


                <div class="topup-payment-code">
                    ${Utils.escapeHTML(virtualAccount)}
                </div>


                <div class="topup-payment-information">
                    <div>
                        <span>Bank Tujuan</span>
                        <strong>BCA / BNI / Mandiri</strong>
                    </div>

                    <div>
                        <span>Total Transfer</span>
                        <strong>
                            ${Utils.formatRupiah(
                                this.selectedProduct.price
                            )}
                        </strong>
                    </div>
                </div>


                <p class="topup-payment-instruction">
                    Transfer sesuai total pembayaran ke nomor
                    Virtual Account di atas. Transaksi ini hanya simulasi.
                </p>

            </div>
        `;

        this.paymentDetail.classList.remove("hidden");

        return;
    }


    if (this.selectedPaymentMethod === "qris") {
        this.paymentDetail.innerHTML = `
            <div class="topup-payment-detail-card">

                <div class="topup-payment-detail-heading">
                    <div>
                        <span>QRIS PAYMENT</span>
                        <h4>Scan QR Pembayaran</h4>
                    </div>

                    <i class="fa-solid fa-qrcode"></i>
                </div>


                <div class="topup-qris-wrapper">

                    <div
                        id="topupQrisCode"
                        class="topup-qris-code"
                    ></div>


                    <div>
                        <span>Total Pembayaran</span>

                        <strong>
                            ${Utils.formatRupiah(
                                this.selectedProduct.price
                            )}
                        </strong>

                        <p>
                            QR berlaku selama
                            <b id="topupQrisCountdown">
                                05:00
                            </b>
                        </p>
                    </div>

                </div>


                <p class="topup-payment-instruction">
                    Scan QRIS menggunakan aplikasi pembayaran.
                    QR ini hanya digunakan untuk simulasi frontend.
                </p>

            </div>
        `;

        this.paymentDetail.classList.remove("hidden");

        this.renderQrisCode();

        this.startQrisCountdown();

        return;
    }


    if (this.selectedPaymentMethod === "teller") {
        const paymentCode =
            this.generateTellerPaymentCode();

        this.paymentDetail.innerHTML = `
            <div class="topup-payment-detail-card">

                <div class="topup-payment-detail-heading">
                    <div>
                        <span>TELLER / KASIR</span>
                        <h4>Kode Pembayaran</h4>
                    </div>

                    <i class="fa-solid fa-store"></i>
                </div>


                <div class="topup-payment-code">
                    ${Utils.escapeHTML(paymentCode)}
                </div>


                <div class="topup-payment-information">
                    <div>
                        <span>Lokasi Pembayaran</span>

                        <strong>
                            Indomaret, Alfamart, Kantor Pos
                        </strong>
                    </div>

                    <div>
                        <span>Total Bayar</span>

                        <strong>
                            ${Utils.formatRupiah(
                                this.selectedProduct.price
                            )}
                        </strong>
                    </div>
                </div>


                <p class="topup-payment-instruction">
                    Tunjukkan kode pembayaran kepada petugas kasir.
                    Pembayaran ini hanya simulasi frontend.
                </p>

            </div>
        `;

        this.paymentDetail.classList.remove("hidden");
    }
},


generateVirtualAccount(phoneNumber) {
    const randomNumber =
        Math.floor(
            100000 + Math.random() * 900000
        );

    return `8808${phoneNumber.slice(-8)}${randomNumber}`;
},


generateTellerPaymentCode() {
    const randomNumber =
        Math.floor(
            10000000 + Math.random() * 90000000
        );

    return `ALDI-${randomNumber}`;
},


renderQrisCode() {
    const qrisElement =
        document.getElementById(
            "topupQrisCode"
        );

    if (!qrisElement) {
        return;
    }

    qrisElement.innerHTML = "";

    const qrisValue = [
        "ALDISPAYMENT",
        this.phoneInput.value,
        this.currentProvider.key,
        this.selectedProduct.id,
        this.selectedProduct.price,
        Date.now()
    ].join("-");


    if (typeof QRCode !== "undefined") {
        new QRCode(qrisElement, {
            text: qrisValue,
            width: 180,
            height: 180
        });

        return;
    }


    qrisElement.innerHTML = `
        <div class="topup-qris-placeholder">
            <i class="fa-solid fa-qrcode"></i>

            <span>
                QRIS SIMULASI
            </span>
        </div>
    `;
},


startQrisCountdown() {
    this.clearQrisCountdown();

    let remainingSeconds = 5 * 60;

    const countdownElement =
        document.getElementById(
            "topupQrisCountdown"
        );


    const renderCountdown = () => {
    if (
        !countdownElement
        || !document.body.contains(
            countdownElement
        )
    ) {
        this.clearQrisCountdown();

        return;
    }


    const minutes =
        Math.floor(
            remainingSeconds / 60
        );

    const seconds =
        remainingSeconds % 60;


    countdownElement.textContent =
        `${String(minutes).padStart(2, "0")}:`
        + `${String(seconds).padStart(2, "0")}`;
};


    renderCountdown();


    this.qrisCountdownInterval =
        window.setInterval(() => {
            remainingSeconds -= 1;

            renderCountdown();

            if (remainingSeconds <= 0) {
                this.clearQrisCountdown();

                this.processPaymentButton.disabled = true;

                UI.showToast(
                    "QRIS telah kedaluwarsa. Pilih kembali metode QRIS untuk membuat QR baru.",
                    "warning"
                );
            }
        }, 1000);
},


clearQrisCountdown() {
    if (this.qrisCountdownInterval) {
        window.clearInterval(
            this.qrisCountdownInterval
        );

        this.qrisCountdownInterval = null;
    }
},


async handleProcessPayment() {
    /*
     * PART 9B
     * DOUBLE PAYMENT PROTECTION
     */

    if (this.isProcessingPayment) {
        return;
    }


    if (!this.selectedProduct) {
        UI.showToast(
            "Produk belum dipilih.",
            "warning"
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


    if (!this.validateCurrentPhone()) {
        return;
    }


    const currentBalance =
        StorageService.getBalance();


    const paymentAmount =
        Number(
            this.selectedProduct.price
        );


    if (
        !Number.isFinite(paymentAmount)
        || paymentAmount <= 0
    ) {
        UI.showToast(
            "Nominal pembayaran tidak valid.",
            "error"
        );

        return;
    }


    if (currentBalance < paymentAmount) {
        UI.showToast(
            "Saldo Aldispayment tidak mencukupi.",
            "error"
        );

        return;
    }


    /*
     * SIMPAN SNAPSHOT DATA SEBELUM ASYNC DELAY
     */

    const selectedProductSnapshot = {
        ...this.selectedProduct
    };


    const selectedProviderSnapshot = {
        ...this.currentProvider
    };


    const selectedPaymentMethodSnapshot =
        this.selectedPaymentMethod;


    const phoneNumberSnapshot =
        this.normalizePhoneNumber(
            this.phoneInput.value
        );


    /*
     * LOCK PEMBAYARAN
     */

    this.isProcessingPayment = true;


    if (this.processPaymentButton) {
        this.processPaymentButton.disabled =
            true;
    }


    UI.showLoading(
        "Memproses Pembayaran",
        "Transaksi pulsa atau paket data sedang diproses."
    );


    try {
        /*
         * SIMULASI PROSES SERVER
         */

        await new Promise((resolve) => {
            window.setTimeout(
                resolve,
                1500
            );
        });


        /*
         * CEK SALDO TERBARU SETELAH DELAY
         */

        const latestBalance =
            StorageService.getBalance();


        if (latestBalance < paymentAmount) {
            throw new Error(
                "Saldo berubah dan tidak lagi mencukupi."
            );
        }


        /*
         * HITUNG SALDO DAN REWARD
         */

        const remainingBalance =
            latestBalance - paymentAmount;


        const rewardEarned =
            Math.max(
                1,
                Math.floor(
                    paymentAmount / 100000
                )
            );


        const currentRewardPoint =
            StorageService.getRewardPoint();


        /*
         * BUAT TRANSAKSI DARI SNAPSHOT
         */

        const transaction = {
            id:
                `TOPUP-${Date.now()}-`
                + `${Math.floor(
                    1000 + Math.random() * 9000
                )}`,

            type: "topup",

            service:
                selectedProductSnapshot.type
                    === "pulsa"
                    ? "Isi Pulsa"
                    : "Paket Data",

            category: "topup",

            customerName:
                selectedProviderSnapshot.name,

            customerId:
                phoneNumberSnapshot,

            provider:
                selectedProviderSnapshot.name,

            productType:
                selectedProductSnapshot.type,

            productId:
                selectedProductSnapshot.id,

            productName:
                selectedProductSnapshot.name,

            amount:
                paymentAmount,

            total:
                paymentAmount,

            paymentMethod:
                selectedPaymentMethodSnapshot,

            status: "success",

            rewardEarned:
                rewardEarned,

            createdAt:
                new Date().toISOString()
        };


        /*
         * VALIDASI + SIMPAN TRANSAKSI
         */

        const transactionSaved =
            safelyStoreTransaction(
                transaction
            );


        if (!transactionSaved) {
            throw new Error(
                "Transaksi Topup gagal disimpan."
            );
        }


        /*
         * UPDATE SALDO SETELAH TRANSAKSI
         * BERHASIL DISIMPAN
         */

        const balanceSaved =
            StorageService.setBalance(
                remainingBalance
            );


        if (balanceSaved === false) {
            throw new Error(
                "Saldo gagal diperbarui."
            );
        }


        /*
         * UPDATE REWARD
         */

        const rewardSaved =
            StorageService.setRewardPoint(
                currentRewardPoint
                + rewardEarned
            );


        if (rewardSaved === false) {
            throw new Error(
                "Reward gagal diperbarui."
            );
        }


        /*
         * SINKRONISASI APLIKASI
         */

        if (
            typeof synchronizeAfterTransaction
                === "function"
        ) {
            synchronizeAfterTransaction();

        } else {
            if (
                typeof loadApplicationState
                    === "function"
            ) {
                loadApplicationState();
            }


            if (
                typeof renderBalance
                    === "function"
            ) {
                renderBalance();
            }


            if (
                typeof renderDashboardStatistics
                    === "function"
            ) {
                renderDashboardStatistics();
            }


            if (
                typeof renderRecentTransactions
                    === "function"
            ) {
                renderRecentTransactions();
            }


            if (
                typeof HistoryModule
                    !== "undefined"
                && typeof HistoryModule.render
                    === "function"
            ) {
                HistoryModule.render();
            }
        }


        /*
         * STOP QRIS TIMER
         */

        this.clearQrisCountdown();


        /*
         * TUTUP SECTION PEMBAYARAN
         */

        this.hidePaymentSection();


        /*
         * HILANGKAN LOADING
         */

        UI.hideLoading();


        /*
         * NOTIFIKASI
         */

        UI.showToast(
            "Pembayaran berhasil diproses.",
            "success"
        );


        /*
         * TAMPILKAN STRUK
         */

        this.showTopupPaymentSuccess(
            transaction,
            remainingBalance,
            rewardEarned
        );


    } catch (error) {
        console.error(
            "Part 9B: Gagal memproses transaksi Topup.",
            error
        );


        UI.hideLoading();


        UI.showToast(
            "Pembayaran gagal diproses.",
            "error"
        );


    } finally {
        /*
         * LOCK SELALU DILEPAS
         */

        this.isProcessingPayment = false;


        /*
         * JIKA SECTION PEMBAYARAN MASIH TERBUKA,
         * AKTIFKAN KEMBALI TOMBOL SESUAI STATE.
         */

        if (
            this.processPaymentButton
            && !this.paymentSection.classList
                .contains("hidden")
        ) {
            this.processPaymentButton.disabled =
                !this.selectedPaymentMethod;
        }
    }
},


showTopupPaymentSuccess(
    transaction,
    remainingBalance,
    rewardEarned
) {
    const paymentMethodNames = {
        va: "Virtual Account",
        qris: "QRIS",
        teller: "Teller / Kasir"
    };


    UI.openModal({
        title: "Pembayaran Berhasil",

        subtitle:
            "Transaksi berhasil disimpan di localStorage.",

        body: `
            <div class="spp-payment-receipt">

                <div class="spp-success-icon">
                    <i class="fa-solid fa-circle-check"></i>
                </div>


                <h3>
                    Topup Berhasil
                </h3>


                <p>
                    Produk berhasil dibeli dan transaksi
                    telah disimpan.
                </p>


                <div class="spp-receipt-information">

                    <div>
                        <span>ID Transaksi</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.id
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Nomor Tujuan</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.customerId
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Provider</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.provider
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Produk</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.productName
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Metode Pembayaran</span>

                        <strong>
                            ${Utils.escapeHTML(
                                paymentMethodNames[
                                    transaction.paymentMethod
                                ] || "-"
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Reward Diperoleh</span>

                        <strong>
                            +${new Intl.NumberFormat("id-ID")
                                .format(rewardEarned)} Poin
                        </strong>
                    </div>

                </div>


                <div class="spp-receipt-total">

                    <span>Total Pembayaran</span>

                    <strong>
                        ${Utils.formatRupiah(
                            transaction.total
                        )}
                    </strong>

                </div>


                <div class="spp-receipt-balance">

                    <span>Sisa Saldo Simulasi</span>

                    <strong>
                        ${Utils.formatRupiah(
                            remainingBalance
                        )}
                    </strong>

                </div>

            </div>
        `,

        footer: `
            <button
                type="button"
                id="printTopupReceiptButton"
                class="secondary-action-button"
            >
                <i class="fa-solid fa-print"></i>
                Cetak Struk
            </button>


            <button
                type="button"
                id="closeTopupReceiptButton"
                class="primary-action-button"
            >
                Tutup
            </button>
        `
    });


    document
    .getElementById("printTopupReceiptButton")
    .addEventListener("click", () => {
        this.printTopupReceipt();
    });


    document
    .getElementById(
        "closeTopupReceiptButton"
    )
    .addEventListener(
        "click",
        () => {
            UI.closeModal();

            this.resetAfterSuccessfulPayment();
        }
    );
},

printTopupReceipt() {
    const receiptElement =
        document.querySelector(
            ".spp-payment-receipt"
        );

    if (!receiptElement) {
        UI.showToast(
            "Struk pembayaran tidak ditemukan.",
            "error"
        );

        return;
    }

    const printWindow = window.open(
        "",
        "_blank",
        "width=700,height=800"
    );

    if (!printWindow) {
        UI.showToast(
            "Popup diblokir browser. Izinkan popup untuk mencetak struk.",
            "warning"
        );

        return;
    }

    const receiptHTML =
        receiptElement.outerHTML;


    printWindow.document.open();

    printWindow.document.write(`
        <!DOCTYPE html>

        <html lang="id">

        <head>

            <meta charset="UTF-8">

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            >

            <title>
                Struk Pembayaran Aldispayment
            </title>


            <style>

                * {
                    box-sizing: border-box;
                }


                body {
                    margin: 0;
                    padding: 30px;
                    background: #ffffff;
                    color: #0f172a;
                    font-family:
                        Arial,
                        Helvetica,
                        sans-serif;
                }


                .spp-payment-receipt {
                    width: 100%;
                    max-width: 520px;
                    margin: 0 auto;
                    padding: 28px;
                    border: 1px solid #cbd5e1;
                    border-radius: 16px;
                }


                .spp-success-icon {
                    text-align: center;
                    font-size: 42px;
                }


                .spp-payment-receipt > h3 {
                    margin: 14px 0 6px;
                    text-align: center;
                    font-size: 24px;
                }


                .spp-payment-receipt > p {
                    margin: 0 0 24px;
                    text-align: center;
                    color: #64748b;
                    font-size: 13px;
                }


                .spp-receipt-information {
                    border-top: 1px solid #e2e8f0;
                }


                .spp-receipt-information > div,
                .spp-receipt-total,
                .spp-receipt-balance {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 20px;
                    padding: 12px 0;
                    border-bottom: 1px solid #e2e8f0;
                }


                .spp-receipt-information span,
                .spp-receipt-total span,
                .spp-receipt-balance span {
                    color: #64748b;
                    font-size: 12px;
                }


                .spp-receipt-information strong,
                .spp-receipt-total strong,
                .spp-receipt-balance strong {
                    max-width: 60%;
                    text-align: right;
                    word-break: break-word;
                    font-size: 13px;
                }


                .spp-receipt-total {
                    margin-top: 12px;
                    font-size: 16px;
                }


                .spp-receipt-total strong {
                    font-size: 18px;
                }


                .spp-receipt-balance {
                    border-bottom: 0;
                }


                .receipt-footer {
                    margin-top: 24px;
                    padding-top: 18px;
                    border-top: 1px dashed #94a3b8;
                    text-align: center;
                    color: #64748b;
                    font-size: 11px;
                    line-height: 1.6;
                }


                @page {
                    size: A5;
                    margin: 12mm;
                }


                @media print {

                    body {
                        padding: 0;
                    }


                    .spp-payment-receipt {
                        max-width: none;
                        border: 0;
                        border-radius: 0;
                        padding: 0;
                    }

                }

            </style>

        </head>


        <body>

            ${receiptHTML}


            <div class="receipt-footer">

                Aldispayment<br>

                Semua Pembayaran, Satu Aplikasi<br>

                Struk ini merupakan bukti transaksi simulasi.

            </div>


            <script>

                window.onload = function () {

                    window.focus();

                    window.print();

                };


                window.onafterprint = function () {

                    window.close();

                };

            <\/script>

        </body>

        </html>
    `);


    printWindow.document.close();
},

resetAfterSuccessfulPayment() {
    /*
     * STOP SEMUA PROSES PEMBAYARAN
     */

    this.clearQrisCountdown();

    this.isProcessingPayment = false;


    /*
     * RESET STATE DATA
     */

    this.currentProvider = null;

    this.currentProductType = "pulsa";

    this.selectedProduct = null;

    this.selectedPaymentMethod = null;


    /*
     * RESET NOMOR HP
     */

    this.phoneInput.value = "";

    UI.clearFieldError(
        this.phoneInput,
        this.phoneError
    );


    /*
     * RESET PROVIDER
     */

    this.providerCards.forEach((card) => {
        card.classList.remove("active");
    });

    this.detectedProviderBadge.textContent =
        "Provider";

    this.detectedProviderBadge.classList.add(
        "hidden"
    );


    /*
     * RESET TAB PRODUK
     */

    this.productTabs.forEach((tab) => {
        tab.classList.toggle(
            "active",
            tab.dataset.topupProduct === "pulsa"
        );
    });

    this.pulsaProducts.classList.remove(
        "hidden"
    );

    this.dataProducts.classList.add(
        "hidden"
    );


    /*
     * RESET CUSTOM NOMINAL
     */

    this.customNominalSection.classList.add(
        "hidden"
    );

    this.customNominalInput.value = "";


    /*
     * RESET PILIHAN PRODUK
     */

    this.clearProductCardSelection();

    this.renderDataPackages();


    /*
     * RESET PREVIEW
     */

    this.previewSection.classList.add(
        "hidden"
    );

    this.previewContent.innerHTML = "";


    /*
     * RESET PAYMENT SECTION
     */

    this.hidePaymentSection();


    /*
     * RESET PAYMENT DETAIL
     */

    if (this.paymentDetail) {
        this.paymentDetail.innerHTML = "";

        this.paymentDetail.classList.add(
            "hidden"
        );
    }


    /*
     * RESET TOTAL
     */

    if (this.paymentTotal) {
        this.paymentTotal.textContent =
            Utils.formatRupiah(0);
    }


    /*
     * RESET TOMBOL
     */

    if (this.processPaymentButton) {
        this.processPaymentButton.disabled =
            true;
    }


    /*
     * KEMBALIKAN FOCUS
     */

    window.setTimeout(() => {
        this.phoneInput.focus();
    }, 100);
},

showPaymentSection() {
    if (!this.validateCurrentPhone()) {
        return;
    }

    if (!this.selectedProduct) {
        UI.showToast(
            "Pilih produk terlebih dahulu.",
            "warning"
        );

        return;
    }

    this.selectedPaymentMethod = null;

    this.paymentMethodCards.forEach((card) => {
        card.classList.remove("active");
    });

    this.paymentTotal.textContent =
        Utils.formatRupiah(
            this.selectedProduct.price
        );

    this.paymentDetail.innerHTML = "";
    this.paymentDetail.classList.add("hidden");

    this.processPaymentButton.disabled = true;

    this.paymentSection.classList.remove("hidden");

    setTimeout(() => {
        this.paymentSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 100);
},

hidePaymentSection() {
    this.clearQrisCountdown();

    this.selectedPaymentMethod = null;

    this.paymentMethodCards.forEach((card) => {
        card.classList.remove("active");
    });

    if (this.paymentDetail) {
        this.paymentDetail.innerHTML = "";
        this.paymentDetail.classList.add("hidden");
    }

    if (this.paymentSection) {
        this.paymentSection.classList.add("hidden");
    }

    if (this.paymentTotal) {
        this.paymentTotal.textContent =
            Utils.formatRupiah(0);
    }

    if (this.processPaymentButton) {
        this.processPaymentButton.disabled = true;
    }
},

    /* =====================================================
       RESET
    ===================================================== */

    clearProductCardSelection() {
        document
            .querySelectorAll(
                ".topup-nominal-card, .topup-data-package-card"
            )
            .forEach((card) => {
                card.classList.remove("active");
            });
    },


    clearSelectedProduct() {
        this.selectedProduct = null;

        this.clearProductCardSelection();

        this.customNominalSection.classList.add(
            "hidden"
        );

        this.customNominalInput.value = "";

        this.hidePreview();
    },


    resetOrder() {
    this.clearSelectedProduct();

    this.phoneInput.focus();

    UI.showToast(
        "Silakan pilih kembali produk yang ingin dibeli.",
        "info"
    );
},


resetState() {
    this.clearQrisCountdown();

    this.isProcessingPayment = false;

    this.currentProvider = null;

    this.currentProductType = "pulsa";

    this.selectedProduct = null;

    this.selectedPaymentMethod = null;


    this.phoneInput.value = "";

    UI.clearFieldError(
        this.phoneInput,
        this.phoneError
    );


    this.providerCards.forEach((card) => {
        card.classList.remove("active");
    });


    this.productTabs.forEach((tab) => {
        tab.classList.toggle(
            "active",
            tab.dataset.topupProduct === "pulsa"
        );
    });


    this.pulsaProducts.classList.remove(
        "hidden"
    );

    this.dataProducts.classList.add(
        "hidden"
    );


    this.customNominalSection.classList.add(
        "hidden"
    );

    this.customNominalInput.value = "";


    this.detectedProviderBadge.textContent =
        "Provider";

    this.detectedProviderBadge.classList.add(
        "hidden"
    );


    this.clearProductCardSelection();

    this.renderDataPackages();

    this.hidePreview();


    if (this.processPaymentButton) {
        this.processPaymentButton.disabled =
            true;
    }
},


showView() {
    this.phoneInput.focus();
}
};