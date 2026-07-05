"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 4C - TRANSACTION HISTORY MODULE
========================================================= */

const HistoryModule = {
    searchInput: null,
    categoryFilter: null,
    statusFilter: null,
    clearHistoryButton: null,

    totalTransactionElement: null,
    successTransactionElement: null,
    pendingTransactionElement: null,
    totalExpenseElement: null,

    tableWrapper: null,
    transactionBody: null,
    emptyState: null,
    resultInformation: null,


    initialize() {
        this.cacheElements();

        if (!this.transactionBody) {
            console.warn(
                "HistoryModule tidak dijalankan karena elemen history tidak ditemukan."
            );

            return;
        }

        this.bindEvents();

        this.render();

        console.log(
            "HistoryModule Part 4C berhasil dimuat."
        );
    },


    cacheElements() {
        this.searchInput =
            document.getElementById(
                "historySearchInput"
            );

        this.categoryFilter =
            document.getElementById(
                "historyCategoryFilter"
            );

        this.statusFilter =
            document.getElementById(
                "historyStatusFilter"
            );

        this.clearHistoryButton =
            document.getElementById(
                "clearHistoryButton"
            );


        this.totalTransactionElement =
            document.getElementById(
                "historyTotalTransaction"
            );

        this.successTransactionElement =
            document.getElementById(
                "historySuccessTransaction"
            );

        this.pendingTransactionElement =
            document.getElementById(
                "historyPendingTransaction"
            );

        this.totalExpenseElement =
            document.getElementById(
                "historyTotalExpense"
            );


        this.tableWrapper =
            document.getElementById(
                "historyTableWrapper"
            );

        this.transactionBody =
            document.getElementById(
                "historyTransactionBody"
            );

        this.emptyState =
            document.getElementById(
                "historyEmptyState"
            );

        this.resultInformation =
            document.getElementById(
                "historyResultInformation"
            );
    },


    bindEvents() {
        this.searchInput.addEventListener(
            "input",
            () => {
                this.renderTransactions();
            }
        );


        this.categoryFilter.addEventListener(
            "change",
            () => {
                this.renderTransactions();
            }
        );


        this.statusFilter.addEventListener(
            "change",
            () => {
                this.renderTransactions();
            }
        );


        this.clearHistoryButton.addEventListener(
            "click",
            () => {
                this.handleClearHistory();
            }
        );


        this.transactionBody.addEventListener(
            "click",
            (event) => {
                const detailButton =
                    event.target.closest(
                        "[data-history-detail]"
                    );

                if (!detailButton) {
                    return;
                }

                this.showTransactionDetail(
                    detailButton.dataset.historyDetail
                );
            }
        );
    },


    /* =====================================================
       NORMALIZE TRANSACTION

       Mendukung struktur transaksi Bills dan SPP.
    ===================================================== */

    normalizeTransaction(transaction) {
        return {
            original: transaction,

            id:
                transaction.id || "-",

            service:
                transaction.service
                || transaction.category
                || "Transaksi",

            category:
                String(
                    transaction.category
                    || transaction.service
                    || ""
                ).toLowerCase(),

            customerName:
                transaction.customerName
                || transaction.customer
                || transaction.studentName
                || "-",

            customerId:
                transaction.customerId
                || transaction.nim
                || transaction.customerNumber
                || "-",

            createdAt:
                transaction.createdAt
                || transaction.date
                || new Date().toISOString(),

            paymentMethod:
                transaction.paymentMethod
                || transaction.method
                || "-",

            total:
                Number(
                    transaction.total
                    ?? transaction.amount
                    ?? 0
                ),

            status:
                transaction.status || "pending"
        };
    },


    getTransactions() {
        return StorageService
            .getTransactions()
            .map((transaction) => {
                return this.normalizeTransaction(
                    transaction
                );
            });
    },


    getFilteredTransactions() {
        const searchKeyword =
            this.searchInput.value
                .trim()
                .toLowerCase();

        const selectedCategory =
            this.categoryFilter.value;

        const selectedStatus =
            this.statusFilter.value;


        return this.getTransactions()
            .filter((transaction) => {

                const searchableText = [
                    transaction.id,
                    transaction.service,
                    transaction.category,
                    transaction.customerName,
                    transaction.customerId,
                    transaction.paymentMethod
                ]
                    .join(" ")
                    .toLowerCase();


                const matchesSearch =
                    searchableText.includes(
                        searchKeyword
                    );


                const matchesCategory =
                    selectedCategory === "all"
                    || transaction.category.includes(
                        selectedCategory
                    );


                const matchesStatus =
                    selectedStatus === "all"
                    || transaction.status
                        === selectedStatus;


                return (
                    matchesSearch
                    && matchesCategory
                    && matchesStatus
                );
            })
            .sort((transactionA, transactionB) => {
                return (
                    new Date(transactionB.createdAt)
                    -
                    new Date(transactionA.createdAt)
                );
            });
    },


    render() {
        this.renderStatistics();

        this.renderTransactions();
    },


    renderStatistics() {
        const transactions =
            this.getTransactions();


        const successfulTransactions =
            transactions.filter(
                (transaction) => {
                    return (
                        transaction.status
                        === "success"
                    );
                }
            );


        const pendingTransactions =
            transactions.filter(
                (transaction) => {
                    return (
                        transaction.status
                        === "pending"
                    );
                }
            );


        const totalExpense =
            successfulTransactions.reduce(
                (total, transaction) => {
                    return (
                        total
                        + transaction.total
                    );
                },
                0
            );


        this.totalTransactionElement.textContent =
            transactions.length;


        this.successTransactionElement.textContent =
            successfulTransactions.length;


        this.pendingTransactionElement.textContent =
            pendingTransactions.length;


        this.totalExpenseElement.textContent =
            Utils.formatRupiah(totalExpense);
    },

    formatPaymentMethod(method) {
    const paymentMethodNames = {
        qris: "QRIS",
        va: "Virtual Account",
        teller: "Teller / Kasir"
    };

    return (
        paymentMethodNames[
            String(method).toLowerCase()
        ]
        || method
        || "-"
    );
},

    renderTransactions() {
        const transactions =
            this.getFilteredTransactions();


        this.transactionBody.innerHTML = "";


        this.resultInformation.textContent =
            `Menampilkan ${transactions.length} transaksi.`;


        if (transactions.length === 0) {
            this.tableWrapper.classList.add(
                "hidden"
            );

            this.emptyState.classList.remove(
                "hidden"
            );

            return;
        }


        this.tableWrapper.classList.remove(
            "hidden"
        );

        this.emptyState.classList.add(
            "hidden"
        );


        transactions.forEach(
            (transaction) => {

                const status =
                    getTransactionStatusBadge(
                        transaction.status
                    );


                const row =
                    document.createElement("tr");


                row.className =
                    "transaction-row";


                row.innerHTML = `
                    <td class="transaction-cell font-bold">
                        ${Utils.escapeHTML(transaction.id)}
                    </td>


                    <td class="transaction-cell">
                        ${Utils.escapeHTML(transaction.service)}
                    </td>


                    <td class="transaction-cell">
                        <div>
                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.customerName
                                )}
                            </strong>

                            <div
                                class="
                                    mt-1
                                    text-xs
                                    text-slate-500
                                "
                            >
                                ${Utils.escapeHTML(
                                    transaction.customerId
                                )}
                            </div>
                        </div>
                    </td>


                    <td class="transaction-cell">
                        ${Utils.formatDate(
                            transaction.createdAt
                        )}
                    </td>


                    <td class="transaction-cell">
                        ${Utils.escapeHTML(
    this.formatPaymentMethod(
        transaction.paymentMethod
    )
)}
                    </td>


                    <td class="transaction-cell font-bold">
                        ${Utils.formatRupiah(
                            transaction.total
                        )}
                    </td>


                    <td class="transaction-cell">
                        <span
                            class="
                                rounded-full
                                px-3
                                py-1.5
                                text-xs
                                font-bold
                                ${status.className}
                            "
                        >
                            ${status.label}
                        </span>
                    </td>


                    <td class="transaction-cell">
                        <button
                            type="button"
                            class="history-action-button"
                            data-history-detail="${Utils.escapeHTML(
                                transaction.id
                            )}"
                            aria-label="Lihat detail transaksi"
                        >
                            <i class="fa-solid fa-eye"></i>
                        </button>
                    </td>
                `;


                this.transactionBody.appendChild(
                    row
                );
            }
        );
    },


    showTransactionDetail(transactionId) {
        const transaction =
            this.getTransactions().find(
                (item) => {
                    return item.id === transactionId;
                }
            );


        if (!transaction) {
            UI.showToast(
                "Data transaksi tidak ditemukan.",
                "error"
            );

            return;
        }


        const status =
            getTransactionStatusBadge(
                transaction.status
            );


        UI.openModal({
            title: "Detail Transaksi",

            subtitle:
                "Informasi transaksi Aldispayment.",

            body: `
                <div class="spp-payment-receipt">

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
                            <span>Layanan</span>

                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.service
                                )}
                            </strong>
                        </div>


                        <div>
                            <span>Pelanggan</span>

                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.customerName
                                )}
                            </strong>
                        </div>


                        <div>
                            <span>Nomor Pelanggan / NIM</span>

                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.customerId
                                )}
                            </strong>
                        </div>


                        <div>
                            <span>Metode Pembayaran</span>

                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.paymentMethod
                                )}
                            </strong>
                        </div>


                        <div>
                            <span>Tanggal Transaksi</span>

                            <strong>
                                ${Utils.formatDate(
                                    transaction.createdAt
                                )}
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


                    <div class="mt-5">

                        <span
                            class="
                                rounded-full
                                px-3
                                py-1.5
                                text-xs
                                font-bold
                                ${status.className}
                            "
                        >
                            ${status.label}
                        </span>

                    </div>

                </div>
            `,

            footer: `
                <button
                    type="button"
                    id="closeHistoryDetailButton"
                    class="primary-action-button"
                >
                    Tutup
                </button>
            `
        });


        document
            .getElementById(
                "closeHistoryDetailButton"
            )
            .addEventListener(
                "click",
                () => {
                    UI.closeModal();
                }
            );
    },


    handleClearHistory() {
        const transactions =
            StorageService.getTransactions();


        if (transactions.length === 0) {
            UI.showToast(
                "Belum ada riwayat transaksi.",
                "info"
            );

            return;
        }


        const confirmed =
            window.confirm(
                "Apakah Anda yakin ingin menghapus seluruh riwayat transaksi?"
            );


        if (!confirmed) {
            return;
        }


        StorageService.clearTransactions();

        refreshApplicationState();

        this.render();


        UI.showToast(
            "Seluruh riwayat transaksi berhasil dihapus.",
            "success"
        );
    }
};