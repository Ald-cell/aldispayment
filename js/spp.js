"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 4A - SPP / BIAYA KULIAH
========================================================= */

const SPPModule = {
    currentSPPData: null,
    selectedInstallments: [],
    selectedPaymentMethod: null,
    sppPaymentTotal: 0,
    qrisTimerInterval: null,
    isProcessingPayment: false,

    updateActiveSemester() {
        const semesterElement =
            document.getElementById("activeSemester");

        if (!semesterElement) {
            return;
        }

        const now = new Date();

        const currentYear =
            now.getFullYear();

        const currentMonth =
            now.getMonth() + 1;

        let academicStartYear;
        let academicEndYear;
        let semesterName;

        if (currentMonth <= 6) {
            academicStartYear =
                currentYear - 1;

            academicEndYear =
                currentYear;

            semesterName =
                "Genap";
        } else {
            academicStartYear =
                currentYear;

            academicEndYear =
                currentYear + 1;

            semesterName =
                "Ganjil";
        }

        semesterElement.textContent =
            `${academicStartYear}/${academicEndYear} ${semesterName}`;
    },

    initialize() {
        this.cacheElements();

        this.updateActiveSemester();

        this.bindEvents();

        console.log(
            "SPPModule Part 4A berhasil dimuat."
        );
    },

    cacheElements() {
        this.sppForm =
            document.getElementById("sppForm");

        this.nimInput =
            document.getElementById("sppNimInput");

        this.nimError =
            document.getElementById("sppNimError");

        this.sppResultSection =
            document.getElementById("sppResultSection");

        this.sppResultContent =
            document.getElementById("sppResultContent");
    },

    bindEvents() {
    this.sppForm.addEventListener("submit", (event) => {
        event.preventDefault();
        this.handleCheckSPP();
    });

    this.nimInput.addEventListener("input", () => {
        UI.clearFieldError(
            this.nimInput,
            this.nimError
        );
    });

    document
        .querySelectorAll(".spp-dummy-nim-button")
        .forEach((button) => {
            button.addEventListener("click", () => {
                this.nimInput.value = button.dataset.nim;

                UI.clearFieldError(
                    this.nimInput,
                    this.nimError
                );

                this.handleCheckSPP();
            });
        });

    document
        .getElementById("resetSPPButton")
        .addEventListener("click", () => {
            this.resetForm();
            this.nimInput.focus();
        });
},

    async handleCheckSPP() {
        const nim = this.nimInput.value.trim();

        const validation =
            Validation.validateNIM(nim);

        if (!validation.valid) {
            UI.showFieldError(
                this.nimInput,
                this.nimError,
                validation.message
            );

            UI.showToast(
                validation.message,
                "error"
            );

            return;
        }

        UI.clearFieldError(
            this.nimInput,
            this.nimError
        );

        UI.showLoading(
            "Mencari Tagihan Semester",
            "Data mahasiswa sedang diperiksa..."
        );

        await Utils.delay(1000);

        const sppData = SPP_DATA[nim];

        UI.hideLoading();

        if (!sppData) {
            this.hideResult();

            UI.showToast(
                "NIM tidak terdaftar pada data simulasi.",
                "error"
            );

            return;
        }

        this.currentSPPData = sppData;

this.currentSPPData.installments.forEach((item) => {
    if (
        StorageService.isSppPaid(
            this.currentSPPData.student.nim,
            item.id
        )
    ) {
        item.status = "paid";
    }
});

this.selectedInstallments = [];
this.selectedPaymentMethod = null;
this.sppPaymentTotal = 0;

this.renderSPPResult();

        UI.showToast(
            "Data tagihan semester berhasil ditemukan.",
            "success"
        );
    },

    renderSPPResult() {
        const student = this.currentSPPData.student;
        const installments = this.currentSPPData.installments;

        const rows = installments
            .map((item, index) => {
                const isPaid = item.status === "paid";

                return `
                    <tr>
                        <td>${index + 1}</td>

                        <td>
                            <div class="spp-description-cell">
                                <strong>
                                    ${Utils.escapeHTML(item.description)}
                                </strong>

                                <span>
                                    ID: ${Utils.escapeHTML(item.id)}
                                </span>
                            </div>
                        </td>

                        <td>
                            <strong>
                                ${Utils.escapeHTML(item.billCode)}
                            </strong>
                        </td>

                        <td>
                            ${Utils.formatRupiah(item.amount)}
                        </td>

                        <td>
                            <span class="
                                spp-status-badge
                                ${
                                    isPaid
                                        ? "spp-status-paid"
                                        : "spp-status-unpaid"
                                }
                            ">
                                ${
                                    isPaid
                                        ? "Lunas"
                                        : "Belum Lunas"
                                }
                            </span>
                        </td>

                        <td>
                            <input
                                type="checkbox"
                                class="spp-installment-checkbox"
                                value="${Utils.escapeHTML(item.id)}"
                                ${isPaid ? "disabled" : ""}
                                aria-label="Pilih ${Utils.escapeHTML(
                                    item.description
                                )}"
                            >
                        </td>
                    </tr>
                `;
            })
            .join("");

        this.sppResultContent.innerHTML = `
            <div class="spp-student-summary">
                <div>
                    <span>Nama Mahasiswa</span>
                    <strong>
                        ${Utils.escapeHTML(student.name)}
                    </strong>
                </div>

                <div>
                    <span>NIM</span>
                    <strong>
                        ${Utils.escapeHTML(student.nim)}
                    </strong>
                </div>

                <div>
                    <span>Program Studi</span>
                    <strong>
                        ${Utils.escapeHTML(student.program)}
                    </strong>
                </div>

                <div>
                    <span>Semester</span>
                    <strong>
                        ${Utils.escapeHTML(student.semester)}
                    </strong>
                </div>
            </div>

            <div class="spp-table-wrapper">
                <table class="spp-table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Deskripsi Tagihan</th>
                            <th>No. Tagihan</th>
                            <th>Jumlah</th>
                            <th>Status</th>
                            <th>Pilih</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${rows}
                    </tbody>
                </table>
            </div>

            <div class="spp-selection-summary">
                <div>
                    <span>Tagihan Dipilih</span>

                    <strong id="sppSelectedCount">
                        0 Tagihan
                    </strong>
                </div>

                <div>
                    <span>Total Pembayaran</span>

                    <strong id="sppSelectedTotal">
                        Rp0
                    </strong>
                </div>

                <button
                    type="button"
                    id="continueSPPPaymentButton"
                    class="primary-action-button"
                    disabled
                >
                    <i class="fa-solid fa-credit-card"></i>
                    Bayar Tagihan Terpilih
                </button>
            </div>
        `;

        this.sppResultSection.classList.remove("hidden");

        this.bindDynamicEvents();

        setTimeout(() => {
            this.sppResultSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 100);
    },

    bindDynamicEvents() {
        const checkboxes =
            this.sppResultContent.querySelectorAll(
                ".spp-installment-checkbox"
            );

        checkboxes.forEach((checkbox) => {
            checkbox.addEventListener("change", () => {
                this.updateSelectedInstallments();
            });
        });

const paymentButton =
    document.getElementById(
        "continueSPPPaymentButton"
    );

paymentButton.addEventListener("click", () => {
    this.showSPPPaymentMethods();
});
    },

    updateSelectedInstallments() {
        const checkedBoxes = [
            ...this.sppResultContent.querySelectorAll(
                ".spp-installment-checkbox:checked"
            )
        ];

        this.selectedInstallments =
            checkedBoxes.map((checkbox) => checkbox.value);

        const selectedBills =
            this.currentSPPData.installments.filter((item) => {
                return this.selectedInstallments.includes(item.id);
            });

        const total = selectedBills.reduce(
            (sum, item) => {
                return sum + Number(item.amount);
            },
            0
        );

        document.getElementById(
            "sppSelectedCount"
        ).textContent =
            `${selectedBills.length} Tagihan`;

        document.getElementById(
            "sppSelectedTotal"
        ).textContent =
            Utils.formatRupiah(total);

        document.getElementById(
            "continueSPPPaymentButton"
        ).disabled =
            selectedBills.length === 0;
    },

showSPPPaymentMethods() {
    if (this.selectedInstallments.length === 0) {
        UI.showToast(
            "Pilih minimal satu tagihan yang akan dibayar.",
            "error"
        );

        return;
    }

    const selectedBills =
        this.currentSPPData.installments.filter((item) => {
            return this.selectedInstallments.includes(item.id);
        });

    this.sppPaymentTotal = selectedBills.reduce(
        (total, item) => total + Number(item.amount),
        0
    );

    this.selectedPaymentMethod = null;

    const oldPaymentSection =
        document.getElementById("sppPaymentSection");

    if (oldPaymentSection) {
        oldPaymentSection.remove();
    }

    const paymentSection = document.createElement("section");

    paymentSection.id = "sppPaymentSection";
    paymentSection.className = "spp-payment-section";

    paymentSection.innerHTML = `
        <div class="spp-payment-heading">
            <div>
                <span class="section-eyebrow">
                    PEMBAYARAN SPP
                </span>

                <h3>Pilih Metode Pembayaran</h3>

                <p>
                    Pilih salah satu metode untuk membayar
                    ${selectedBills.length} tagihan terpilih.
                </p>
            </div>

            <div class="spp-payment-total-card">
                <span>Total Pembayaran</span>

                <strong>
                    ${Utils.formatRupiah(this.sppPaymentTotal)}
                </strong>
            </div>
        </div>

        <div class="spp-selected-bills-preview">
            ${selectedBills.map((item) => `
                <div class="spp-selected-bill-item">
                    <div>
                        <strong>
                            ${Utils.escapeHTML(item.description)}
                        </strong>

                        <span>
                            ${Utils.escapeHTML(item.billCode)}
                        </span>
                    </div>

                    <strong>
                        ${Utils.formatRupiah(item.amount)}
                    </strong>
                </div>
            `).join("")}
        </div>

        <div class="spp-payment-method-grid">
            <button
                type="button"
                class="spp-payment-method-card"
                data-spp-payment-method="va"
            >
                <span class="spp-payment-method-icon">
                    <i class="fa-solid fa-building-columns"></i>
                </span>

                <strong>Virtual Account</strong>

                <small>
                    Transfer melalui BCA, BNI, atau Mandiri.
                </small>
            </button>

            <button
                type="button"
                class="spp-payment-method-card"
                data-spp-payment-method="qris"
            >
                <span class="spp-payment-method-icon">
                    <i class="fa-solid fa-qrcode"></i>
                </span>

                <strong>QRIS</strong>

                <small>
                    Scan QR Code dan bayar dalam 5 menit.
                </small>
            </button>

            <button
                type="button"
                class="spp-payment-method-card"
                data-spp-payment-method="teller"
            >
                <span class="spp-payment-method-icon">
                    <i class="fa-solid fa-store"></i>
                </span>

                <strong>Teller / Kasir</strong>

                <small>
                    Gunakan kode pembayaran di lokasi pembayaran.
                </small>
            </button>
        </div>

        <div
            id="sppPaymentMethodDetail"
            class="spp-payment-method-detail hidden"
        ></div>

        <button
            type="button"
            id="processSPPPaymentButton"
            class="primary-action-button spp-process-payment-button"
            disabled
        >
            <i class="fa-solid fa-lock"></i>
            Bayar Sekarang
        </button>
    `;

    this.sppResultSection.appendChild(paymentSection);

    this.bindSPPPaymentMethodEvents();

    setTimeout(() => {
        paymentSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 100);
},

bindSPPPaymentMethodEvents() {
    const methodButtons =
        document.querySelectorAll(
            ".spp-payment-method-card"
        );

    methodButtons.forEach((button) => {
        button.addEventListener("click", () => {
            this.selectedPaymentMethod =
                button.dataset.sppPaymentMethod;

            methodButtons.forEach((item) => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            this.renderSPPPaymentMethodDetail();

            document.getElementById(
                "processSPPPaymentButton"
            ).disabled = false;
        });
    });

    document
    .getElementById("processSPPPaymentButton")
    .addEventListener("click", () => {
        this.processSPPPayment();
    });
},

renderSPPPaymentMethodDetail() {
    const detail =
        document.getElementById(
            "sppPaymentMethodDetail"
        );

    if (!detail) {
        return;
    }

    if (this.qrisTimerInterval) {
        clearInterval(this.qrisTimerInterval);
        this.qrisTimerInterval = null;
    }

    if (this.selectedPaymentMethod === "va") {
        const vaNumber =
            `8808${Date.now().toString().slice(-12)}`;

        detail.innerHTML = `
            <div class="spp-method-detail-card">
                <i class="fa-solid fa-building-columns"></i>

                <div>
                    <span>Nomor Virtual Account</span>

                    <strong>${vaNumber}</strong>

                    <p>
                        Transfer sesuai total pembayaran melalui
                        BCA, BNI, atau Mandiri.
                    </p>
                </div>
            </div>
        `;
    }

    if (this.selectedPaymentMethod === "qris") {
        detail.innerHTML = `
            <div class="spp-qris-detail">
                <div id="sppQRCode"></div>

                <div>
                    <span>Selesaikan pembayaran dalam</span>

                    <strong id="sppQRISTimer">05:00</strong>

                    <p>
                        Scan QRIS menggunakan aplikasi pembayaran.
                    </p>
                </div>
            </div>
        `;

        const qrContainer =
            document.getElementById("sppQRCode");

        if (typeof QRCode !== "undefined") {
            new QRCode(qrContainer, {
                text:
                    `ALDISPAYMENT-SPP-${Date.now()}-${this.sppPaymentTotal}`,
                width: 150,
                height: 150
            });
        } else {
            qrContainer.textContent = "QRIS Simulasi";
        }

        this.startSPPQRISTimer();
    }

    if (this.selectedPaymentMethod === "teller") {
        const paymentCode =
            `SPP${Date.now().toString().slice(-10)}`;

        detail.innerHTML = `
            <div class="spp-method-detail-card">
                <i class="fa-solid fa-store"></i>

                <div>
                    <span>Kode Pembayaran</span>

                    <strong>${paymentCode}</strong>

                    <p>
                        Tunjukkan kode ini kepada teller atau kasir
                        pembayaran kampus.
                    </p>
                </div>
            </div>
        `;
    }

    detail.classList.remove("hidden");
},

startSPPQRISTimer() {
    let remainingSeconds = 300;

    const timerElement =
        document.getElementById("sppQRISTimer");

    if (!timerElement) {
        return;
    }

    this.qrisTimerInterval = setInterval(() => {
        remainingSeconds--;

        const minutes =
            Math.floor(remainingSeconds / 60);

        const seconds =
            remainingSeconds % 60;

        timerElement.textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;

        if (remainingSeconds <= 0) {
            clearInterval(this.qrisTimerInterval);

            this.qrisTimerInterval = null;

            timerElement.textContent = "Kedaluwarsa";

            document.getElementById(
                "processSPPPaymentButton"
            ).disabled = true;

            UI.showToast(
                "Waktu pembayaran QRIS telah habis.",
                "error"
            );
        }
    }, 1000);
},

async processSPPPayment() {
    /*
     * CEGAH DOUBLE CLICK / DOUBLE PROCESS
     */

    if (this.isProcessingPayment) {
        return;
    }


    /*
     * VALIDASI DATA MAHASISWA
     */

    if (!this.currentSPPData) {
        UI.showToast(
            "Data mahasiswa tidak tersedia.",
            "error"
        );

        return;
    }


    /*
     * VALIDASI TAGIHAN
     */

    if (this.selectedInstallments.length === 0) {
        UI.showToast(
            "Pilih minimal satu tagihan.",
            "error"
        );

        return;
    }


    /*
     * VALIDASI METODE PEMBAYARAN
     */

    if (!this.selectedPaymentMethod) {
        UI.showToast(
            "Pilih metode pembayaran.",
            "error"
        );

        return;
    }


    const student =
        this.currentSPPData.student;


    /*
     * SIMPAN STATE KE VARIABLE LOKAL.
     *
     * PENTING:
     * Jangan bergantung pada state object
     * setelah transaksi selesai.
     */

    const selectedIds = [
        ...this.selectedInstallments
    ];


    const paymentMethod =
        this.selectedPaymentMethod;


    const selectedBills =
        this.currentSPPData.installments.filter(
            (item) => {
                return selectedIds.includes(
                    item.id
                );
            }
        );


    /*
     * VALIDASI TAGIHAN DITEMUKAN
     */

    if (selectedBills.length === 0) {
        UI.showToast(
            "Tagihan yang dipilih tidak ditemukan.",
            "error"
        );

        return;
    }


    /*
     * CEK TAGIHAN SUDAH DIBAYAR
     */

    const alreadyPaid =
        selectedBills.some((item) => {
            return (
                item.status === "paid"
                ||
                StorageService.isSppPaid(
                    student.nim,
                    item.id
                )
            );
        });


    if (alreadyPaid) {
        UI.showToast(
            "Salah satu tagihan sudah pernah dibayar.",
            "error"
        );

        this.renderSPPResult();

        return;
    }


    /*
     * HITUNG TOTAL
     */

    const total =
        selectedBills.reduce(
            (sum, item) => {
                return (
                    sum
                    + Number(item.amount)
                );
            },
            0
        );


    /*
     * CEK SALDO AWAL
     */

    const currentBalance =
        StorageService.getBalance();


    if (currentBalance < total) {
        UI.showToast(
            "Saldo simulasi tidak mencukupi.",
            "error"
        );

        return;
    }


    const paymentButton =
        document.getElementById(
            "processSPPPaymentButton"
        );


    /*
     * LOCK TRANSAKSI
     */

    this.isProcessingPayment = true;


    if (paymentButton) {
        paymentButton.disabled = true;
    }


    UI.showLoading(
        "Memproses Pembayaran SPP",
        "Mohon tunggu, transaksi sedang diproses..."
    );


    /*
     * VARIABLE HASIL TRANSAKSI.
     *
     * Digunakan di luar try agar error UI
     * tidak dianggap sebagai kegagalan transaksi.
     */

    let completedTransaction = null;

    let completedBalance = null;


    try {

        /*
         * SIMULASI PROSES SERVER
         */

        await Utils.delay(1500);


        /*
         * AMBIL SALDO TERBARU
         */

        const latestBalance =
            StorageService.getBalance();


        if (latestBalance < total) {
            throw new Error(
                "Saldo berubah dan tidak lagi mencukupi."
            );
        }


        /*
         * CEK ULANG STATUS TAGIHAN.
         *
         * Mencegah pembayaran ganda.
         */

        const becamePaid =
            selectedIds.some(
                (installmentId) => {
                    return StorageService.isSppPaid(
                        student.nim,
                        installmentId
                    );
                }
            );


        if (becamePaid) {
            throw new Error(
                "Salah satu tagihan telah dibayar."
            );
        }


        /*
         * DATA TRANSAKSI
         */

        const transactionDate =
            new Date().toISOString();


        const newBalance =
            latestBalance - total;


        const rewardEarned =
            Math.floor(
                total / 100000
            );


        const currentRewardPoint =
            StorageService.getRewardPoint();


        const newRewardPoint =
            currentRewardPoint
            + rewardEarned;


        const transaction = {

            id:
                typeof generateTransactionId
                    === "function"

                    ? generateTransactionId(
                        "SPP"
                    )

                    : `SPP-${Date.now()}`,


            type: "spp",


            category:
                "Biaya Kuliah / SPP",


            service:
                "Pembayaran SPP",


            customerId:
                student.nim,


            customerName:
                student.name,


            description:
                `${selectedBills.length} Tagihan Semester ${student.semester}`,


            amount:
                total,


            paymentMethod:
                paymentMethod,


            status:
                "success",


            createdAt:
                transactionDate,


            date:
                transactionDate,


            items:
                selectedBills.map(
                    (item) => ({
                        id:
                            item.id,

                        billCode:
                            item.billCode,

                        description:
                            item.description,

                        amount:
                            Number(
                                item.amount
                            )
                    })
                )
        };


        /*
         * =================================================
         * COMMIT TRANSAKSI
         * =================================================
         */


        /*
         * 1. SIMPAN TRANSAKSI
         */

        const transactionSaved =
            safelyStoreTransaction(
                transaction
            );


        if (!transactionSaved) {
            throw new Error(
                "Transaksi SPP gagal disimpan."
            );
        }


        /*
         * 2. UPDATE SALDO
         */

        const balanceUpdated =
            StorageService.setBalance(
                newBalance
            );


        if (!balanceUpdated) {
            throw new Error(
                "Saldo gagal diperbarui."
            );
        }


        /*
         * 3. UPDATE REWARD
         */

        const rewardUpdated =
            StorageService.setRewardPoint(
                newRewardPoint
            );


        if (!rewardUpdated) {
            throw new Error(
                "Reward gagal diperbarui."
            );
        }


        /*
         * 4. TANDAI TAGIHAN LUNAS
         */

        StorageService.markSppAsPaid(
            student.nim,
            selectedIds
        );


        /*
         * UPDATE DATA MEMORY
         */

        selectedBills.forEach(
            (selectedBill) => {

                const originalBill =
                    this.currentSPPData
                        .installments
                        .find(
                            (item) => {
                                return (
                                    item.id
                                    ===
                                    selectedBill.id
                                );
                            }
                        );


                if (originalBill) {
                    originalBill.status =
                        "paid";
                }
            }
        );


        /*
         * SIMPAN HASIL TRANSAKSI.
         *
         * Setelah baris ini transaksi dianggap
         * BERHASIL secara bisnis.
         */

        completedTransaction =
            transaction;


        completedBalance =
            newBalance;


    } catch (error) {

        /*
         * =================================================
         * ERROR TRANSAKSI
         * =================================================
         */

        console.error(
            "SPPModule: Gagal memproses transaksi SPP.",
            error
        );


        UI.hideLoading();


        this.isProcessingPayment =
            false;


        if (
            paymentButton
            &&
            document.body.contains(
                paymentButton
            )
        ) {
            paymentButton.disabled =
                false;
        }


        /*
         * HANYA SATU TOAST ERROR
         */

        UI.showToast(
            error.message
            ||
            "Pembayaran SPP gagal diproses.",
            "error"
        );


        return;
    }


    /*
     * =====================================================
     * TRANSAKSI SUDAH BERHASIL
     * =====================================================
     *
     * KODE DI BAWAH TIDAK LAGI BERADA DI DALAM TRY TRANSAKSI.
     */


    /*
     * STOP TIMER QRIS
     */

    if (this.qrisTimerInterval) {
        clearInterval(
            this.qrisTimerInterval
        );

        this.qrisTimerInterval =
            null;
    }


    /*
     * HAPUS SECTION PEMBAYARAN
     */

    const paymentSection =
        document.getElementById(
            "sppPaymentSection"
        );


    if (paymentSection) {
        paymentSection.remove();
    }


    /*
     * RESET STATE PEMBAYARAN
     */

    this.selectedInstallments = [];

    this.selectedPaymentMethod = null;

    this.sppPaymentTotal = 0;

    this.isProcessingPayment = false;


    /*
     * SEMBUNYIKAN LOADING
     */

    UI.hideLoading();


    /*
     * UPDATE DASHBOARD / HISTORY
     *
     * ERROR DI SINI TIDAK BOLEH
     * MEMUNCULKAN TOAST GAGAL TRANSAKSI.
     */

    try {
        if (
            typeof synchronizeAfterTransaction
            === "function"
        ) {
            synchronizeAfterTransaction();
        }


        if (
            typeof refreshApplicationUI
            === "function"
        ) {
            refreshApplicationUI();
        }

    } catch (syncError) {
        console.error(
            "SPPModule: Gagal sinkronisasi UI.",
            syncError
        );
    }


    /*
     * RENDER STATUS TAGIHAN TERBARU
     */

    try {
        this.renderSPPResult();

    } catch (renderError) {
        console.error(
            "SPPModule: Gagal memperbarui tampilan SPP.",
            renderError
        );
    }


    /*
     * TAMPILKAN MODAL STRUK
     */

    try {
        this.showSPPPaymentSuccess(
            completedTransaction,
            completedBalance
        );

    } catch (receiptError) {
        console.error(
            "SPPModule: Gagal menampilkan struk.",
            receiptError
        );
    }


    /*
     * TOAST SUKSES DITAMPILKAN PALING AKHIR.
     *
     * Dengan demikian tidak akan muncul
     * toast sukses kemudian toast error.
     */

    UI.showToast(
        "Pembayaran SPP berhasil diproses.",
        "success"
    );
},

showSPPPaymentSuccess(
    transaction,
    remainingBalance
) {
    const paymentMethodNames = {
        va: "Virtual Account",
        qris: "QRIS",
        teller: "Teller / Kasir"
    };


    const itemsHTML =
        transaction.items
            .map((item) => {
                return `
                    <div class="spp-receipt-item">

                        <div>
                            <strong>
                                ${Utils.escapeHTML(
                                    item.description
                                )}
                            </strong>

                            <span>
                                ${Utils.escapeHTML(
                                    item.billCode
                                )}
                            </span>
                        </div>


                        <strong>
                            ${Utils.formatRupiah(
                                item.amount
                            )}
                        </strong>

                    </div>
                `;
            })
            .join("");


    UI.openModal({
        title:
            "Pembayaran SPP Berhasil",

        subtitle:
            "Transaksi berhasil diproses dan tersimpan.",

        body: `
            <div
                id="sppPaymentReceipt"
                class="spp-payment-receipt"
            >

                <div class="spp-success-icon">
                    <i class="fa-solid fa-circle-check"></i>
                </div>


                <h3>
                    Pembayaran Berhasil
                </h3>


                <p>
                    Tagihan biaya kuliah berhasil dibayar.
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
                        <span>Nama Mahasiswa</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.customerName
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>NIM</span>

                        <strong>
                            ${Utils.escapeHTML(
                                transaction.customerId
                            )}
                        </strong>
                    </div>


                    <div>
                        <span>Metode Pembayaran</span>

                        <strong>
                            ${
                                paymentMethodNames[
                                    transaction.paymentMethod
                                ]
                                || "Tidak diketahui"
                            }
                        </strong>
                    </div>


                    <div>
                        <span>Status</span>

                        <strong>
                            Berhasil
                        </strong>
                    </div>


                    <div>
                        <span>Jumlah Tagihan</span>

                        <strong>
                            ${transaction.items.length}
                            Tagihan
                        </strong>
                    </div>

                </div>


                <div class="spp-receipt-items">
                    ${itemsHTML}
                </div>


                <div class="spp-receipt-total">

                    <span>
                        Total Pembayaran
                    </span>

                    <strong>
                        ${Utils.formatRupiah(
                            transaction.amount
                        )}
                    </strong>

                </div>


                <div class="spp-receipt-balance">

                    <span>
                        Sisa Saldo Simulasi
                    </span>

                    <strong>
                        ${Utils.formatRupiah(
                            remainingBalance
                        )}
                    </strong>

                </div>


                <div class="spp-receipt-transaction-date">

                    <span>
                        Waktu Transaksi
                    </span>

                    <strong>
                        ${Utils.formatDateTime(
                            transaction.createdAt
                        )}
                    </strong>

                </div>

            </div>
        `,


        footer: `
            <button
                type="button"
                id="printSPPReceiptButton"
                class="secondary-action-button"
            >
                <i class="fa-solid fa-print"></i>

                Cetak / Print
            </button>


            <button
                type="button"
                id="downloadSPPReceiptPDFButton"
                class="secondary-action-button"
            >
                <i class="fa-solid fa-file-pdf"></i>

                Download PDF
            </button>


            <button
                type="button"
                id="finishSPPPaymentButton"
                class="primary-action-button"
            >
                <i class="fa-solid fa-house"></i>

                Selesai
            </button>
        `
    });


    const printButton =
        document.getElementById(
            "printSPPReceiptButton"
        );


    const downloadButton =
        document.getElementById(
            "downloadSPPReceiptPDFButton"
        );


    const finishButton =
        document.getElementById(
            "finishSPPPaymentButton"
        );


    if (printButton) {
        printButton.addEventListener(
            "click",
            () => {
                this.printSPPReceipt();
            }
        );
    }


    if (downloadButton) {
        downloadButton.addEventListener(
            "click",
            () => {
                this.downloadSPPReceiptPDF(
                    transaction
                );
            }
        );
    }


    if (finishButton) {
        finishButton.addEventListener(
            "click",
            () => {
                /*
                 * TUTUP MODAL.
                 */

                UI.closeModal();


                /*
                 * RESET TOTAL STATE SPP.
                 */

                this.resetForm();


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
                 * KEMBALI KE DASHBOARD.
                 */

                if (
                    typeof navigateToPage
                    === "function"
                ) {
                    navigateToPage(
                        "dashboard"
                    );
                }
            }
        );
    }
},


/* =========================================================
   PRINT STRUK SPP
========================================================= */

printSPPReceipt() {
    const receipt =
        document.getElementById(
            "sppPaymentReceipt"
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
                Bukti Pembayaran SPP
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


                .spp-payment-receipt {
                    width: 100%;

                    max-width: 760px;

                    margin: 0 auto;
                }


                .spp-success-icon {
                    margin-bottom: 20px;

                    text-align: center;

                    font-size: 54px;

                    color: #059669;
                }


                h3 {
                    margin:
                        0
                        0
                        8px;

                    text-align: center;

                    font-size: 26px;
                }


                .spp-payment-receipt > p {
                    margin:
                        0
                        0
                        28px;

                    text-align: center;

                    color: #64748b;
                }


                .spp-receipt-information {
                    display: grid;

                    grid-template-columns:
                        repeat(
                            2,
                            minmax(0, 1fr)
                        );

                    gap: 12px;

                    margin-bottom: 24px;
                }


                .spp-receipt-information > div {
                    padding: 16px;

                    border:
                        1px
                        solid
                        #dbe3ee;

                    border-radius: 10px;

                    background: #f8fafc;
                }


                .spp-receipt-information span {
                    display: block;

                    margin-bottom: 7px;

                    font-size: 12px;

                    color: #94a3b8;
                }


                .spp-receipt-information strong {
                    font-size: 14px;
                }


                .spp-receipt-item {
                    display: flex;

                    align-items: center;

                    justify-content:
                        space-between;

                    gap: 20px;

                    padding:
                        18px
                        0;

                    border-bottom:
                        1px
                        solid
                        #e2e8f0;
                }


                .spp-receipt-item > div {
                    display: flex;

                    flex-direction: column;

                    gap: 6px;
                }


                .spp-receipt-item span {
                    font-size: 12px;

                    color: #94a3b8;
                }


                .spp-receipt-total,
                .spp-receipt-balance,
                .spp-receipt-transaction-date {
                    display: flex;

                    align-items: center;

                    justify-content:
                        space-between;

                    gap: 20px;

                    margin-top: 14px;

                    padding: 18px;

                    border-radius: 10px;
                }


                .spp-receipt-total {
                    background: #ecfdf5;

                    color: #047857;
                }


                .spp-receipt-balance {
                    background: #f8fafc;
                }


                .spp-receipt-transaction-date {
                    border:
                        1px
                        solid
                        #e2e8f0;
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

            ${receipt.outerHTML}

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


/* =========================================================
   DOWNLOAD PDF STRUK SPP
========================================================= */

async downloadSPPReceiptPDF(
    transaction
) {
    const receipt =
        document.getElementById(
            "sppPaymentReceipt"
        );


    if (!receipt) {
        UI.showToast(
            "Struk pembayaran tidak ditemukan.",
            "error"
        );

        return;
    }


    if (
        typeof html2canvas === "undefined"
        ||
        typeof window.jspdf === "undefined"
    ) {
        UI.showToast(
            "Library PDF belum dimuat. Periksa index.html.",
            "error"
        );

        return;
    }


    const downloadButton =
        document.getElementById(
            "downloadSPPReceiptPDFButton"
        );


    const originalButtonHTML =
        downloadButton
            ? downloadButton.innerHTML
            : "";


    try {
        if (downloadButton) {
            downloadButton.disabled =
                true;


            downloadButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>

                Membuat PDF...
            `;
        }


        UI.showLoading(
            "Membuat PDF",
            "Bukti pembayaran SPP sedang disiapkan..."
        );


        /*
         * CLONE STRUK.
         *
         * JANGAN CAPTURE LANGSUNG MODAL.
         * AGAR HASIL PDF LEBIH STABIL.
         */

        const receiptClone =
            receipt.cloneNode(true);


        receiptClone.id =
            "sppPaymentReceiptPDFClone";


        receiptClone.style.position =
            "fixed";


        receiptClone.style.left =
            "-10000px";


        receiptClone.style.top =
            "0";


        receiptClone.style.width =
            "760px";


        receiptClone.style.maxWidth =
            "760px";


        receiptClone.style.height =
            "auto";


        receiptClone.style.overflow =
            "visible";


        receiptClone.style.background =
            "#ffffff";


        receiptClone.style.padding =
            "32px";


        document.body.appendChild(
            receiptClone
        );


        /*
         * TUNGGU BROWSER RENDER CLONE.
         */

        await new Promise(
            (resolve) => {
                requestAnimationFrame(
                    () => {
                        requestAnimationFrame(
                            resolve
                        );
                    }
                );
            }
        );


        const canvas =
            await html2canvas(
                receiptClone,
                {
                    scale: 2,

                    backgroundColor:
                        "#ffffff",

                    useCORS: true,

                    logging: false,

                    windowWidth: 900,

                    scrollX: 0,

                    scrollY: 0
                }
            );


        receiptClone.remove();


        const imageData =
            canvas.toDataURL(
                "image/png",
                1.0
            );


        const {
            jsPDF
        } =
            window.jspdf;


        const pdf =
            new jsPDF({
                orientation: "portrait",

                unit: "mm",

                format: "a4"
            });


        const pageWidth =
            pdf.internal.pageSize
                .getWidth();


        const pageHeight =
            pdf.internal.pageSize
                .getHeight();


        const margin = 12;


        const printableWidth =
            pageWidth
            - (
                margin * 2
            );


        const printableHeight =
            pageHeight
            - (
                margin * 2
            );


        const imageHeight =
            canvas.height
            * printableWidth
            / canvas.width;


        let heightLeft =
            imageHeight;


        let position =
            margin;


        pdf.addImage(
            imageData,
            "PNG",
            margin,
            position,
            printableWidth,
            imageHeight
        );


        heightLeft -=
            printableHeight;


        while (heightLeft > 0) {
            position =
                margin
                - (
                    imageHeight
                    - heightLeft
                );


            pdf.addPage();


            pdf.addImage(
                imageData,
                "PNG",
                margin,
                position,
                printableWidth,
                imageHeight
            );


            heightLeft -=
                printableHeight;
        }


        const safeTransactionId =
            String(
                transaction.id
                || Date.now()
            )
                .replace(
                    /[^a-zA-Z0-9_-]/g,
                    "-"
                );


        pdf.save(
            `Bukti-Pembayaran-SPP-${safeTransactionId}.pdf`
        );


        UI.hideLoading();


        UI.showToast(
            "Bukti pembayaran SPP berhasil diunduh.",
            "success"
        );


    } catch (error) {
        console.error(
            "SPPModule: Gagal membuat PDF.",
            error
        );


        /*
         * HAPUS CLONE JIKA ERROR.
         */

        const remainingClone =
            document.getElementById(
                "sppPaymentReceiptPDFClone"
            );


        if (remainingClone) {
            remainingClone.remove();
        }


        UI.hideLoading();


        UI.showToast(
            "Gagal membuat file PDF.",
            "error"
        );


    } finally {
        if (downloadButton) {
            downloadButton.disabled =
                false;


            downloadButton.innerHTML =
                originalButtonHTML;
        }
    }
},

resetAfterSuccessfulPayment() {
    /*
     * STOP TIMER QRIS
     */

    if (this.qrisTimerInterval) {
        clearInterval(
            this.qrisTimerInterval
        );

        this.qrisTimerInterval = null;
    }


    /*
     * RESET LOCK
     */

    this.isProcessingPayment = false;


    /*
     * RESET STATE PEMBAYARAN
     */

    this.selectedInstallments = [];

    this.selectedPaymentMethod = null;

    this.sppPaymentTotal = 0;


    /*
     * HAPUS SECTION PEMBAYARAN
     */

    const paymentSection =
        document.getElementById(
            "sppPaymentSection"
        );

    if (paymentSection) {
        paymentSection.remove();
    }


    /*
     * HAPUS PILIHAN CHECKBOX
     */

    document
        .querySelectorAll(
            ".spp-installment-checkbox"
        )
        .forEach((checkbox) => {
            checkbox.checked = false;
        });


    /*
     * TAMPILKAN ULANG STATUS TAGIHAN
     */

    if (this.currentSPPData) {
        this.renderSPPResult();
    }


    /*
     * KEMBALIKAN FOCUS
     */

    window.setTimeout(() => {
        this.nimInput.focus();
    }, 100);
},

showView() {
    if (this.currentSPPData) {
        this.renderSPPResult();

        return;
    }

    this.nimInput.focus();
},

hideResult() {
    this.sppResultSection.classList.add("hidden");
    this.sppResultContent.innerHTML = "";
},

    resetForm() {
    /*
     * STOP TIMER QRIS
     */

    if (this.qrisTimerInterval) {
        clearInterval(
            this.qrisTimerInterval
        );

        this.qrisTimerInterval = null;
    }


    /*
     * HAPUS PAYMENT SECTION
     */

    const paymentSection =
        document.getElementById(
            "sppPaymentSection"
        );

    if (paymentSection) {
        paymentSection.remove();
    }


    /*
     * RESET STATE
     */

    this.currentSPPData = null;

    this.selectedInstallments = [];

    this.selectedPaymentMethod = null;

    this.sppPaymentTotal = 0;

    this.isProcessingPayment = false;


    /*
     * RESET INPUT
     */

    this.nimInput.value = "";

    UI.clearFieldError(
        this.nimInput,
        this.nimError
    );


    /*
     * HAPUS HASIL
     */

    this.hideResult();
},
};