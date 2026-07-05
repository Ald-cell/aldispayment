"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 2 - MAIN APPLICATION
========================================================= */

const PAGE_TITLES = {
    dashboard: "Dashboard",
    bills: "Bayar Tagihan",
    spp: "Biaya Kuliah / SPP",
    topup: "Isi Pulsa & Paket Data",
    history: "Riwayat Transaksi",
    help: "Bantuan & FAQ",
    profile: "Profil Pengguna"
};


const appState = {
    currentPage: "dashboard",
    balanceVisible: true,
    balance: 0,
    transactions: [],
    rewardPoint: 0
};


/* =========================================================
   DOM
========================================================= */

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const openSidebarButton =
    document.getElementById("openSidebarButton");

const themeToggleButton =
    document.getElementById("themeToggleButton");

const themeIcon =
    document.getElementById("themeIcon");

const toggleBalanceButton =
    document.getElementById("toggleBalanceButton");

const balanceIcon =
    document.getElementById("balanceIcon");

const balanceValue =
    document.getElementById("balanceValue");

const pageTitle =
    document.getElementById("pageTitle");

const currentDate =
    document.getElementById("currentDate");

const footerYear =
    document.getElementById("footerYear");

const globalSearchInput =
    document.getElementById("globalSearchInput");

const recentTransactionTableWrapper =
    document.getElementById(
        "recentTransactionTableWrapper"
    );

const recentTransactionBody =
    document.getElementById(
        "recentTransactionBody"
    );

const emptyTransactionState =
    document.getElementById(
        "emptyTransactionState"
    );

const totalTransactionValue =
    document.getElementById(
        "totalTransactionValue"
    );

const monthlyExpenseValue =
    document.getElementById(
        "monthlyExpenseValue"
    );

const pendingTransactionValue =
    document.getElementById(
        "pendingTransactionValue"
    );

/* =========================================================
   APPLICATION STATE
========================================================= */

function loadApplicationState() {
    appState.balance =
        StorageService.getBalance();

    appState.transactions =
        StorageService.getTransactions();

    appState.rewardPoint =
        StorageService.getRewardPoint();
}


function refreshApplicationState() {
    loadApplicationState();

    renderBalance();

    renderDashboardStatistics();

    renderRecentTransactions();
}


/* =========================================================
   DATE
========================================================= */

function renderCurrentDate() {
    const today = new Date();

    currentDate.textContent =
        Utils.formatLongDate(today);

    footerYear.textContent =
        today.getFullYear();
}


/* =========================================================
   SIDEBAR
========================================================= */

function openSidebar() {
    sidebar.classList.remove("-translate-x-full");

    sidebarOverlay.classList.remove("hidden");

    document.body.classList.add("overflow-hidden");
}


function closeSidebar() {
    if (window.innerWidth < 1024) {
        sidebar.classList.add("-translate-x-full");
    }

    sidebarOverlay.classList.add("hidden");

    document.body.classList.remove("overflow-hidden");
}


openSidebarButton.addEventListener(
    "click",
    openSidebar
);


sidebarOverlay.addEventListener(
    "click",
    closeSidebar
);


/* =========================================================
   NAVIGATION
========================================================= */

function navigateToPage(pageName) {
    const selectedPage =
        document.querySelector(
            `[data-page-section="${pageName}"]`
        );

    if (!selectedPage) {
        UI.showToast(
            "Halaman yang dipilih tidak ditemukan.",
            "error"
        );

        return;
    }

    document
        .querySelectorAll(".page-section")
        .forEach((section) => {
            section.classList.add("hidden");
        });

    selectedPage.classList.remove("hidden");

    document
        .querySelectorAll(".nav-link")
        .forEach((navigationButton) => {
            navigationButton.classList.remove(
                "active-nav"
            );
        });

    const activeNavigationButton =
        document.querySelector(
            `.nav-link[data-page="${pageName}"]`
        );

    if (activeNavigationButton) {
        activeNavigationButton.classList.add(
            "active-nav"
        );
    }

    appState.currentPage = pageName;

pageTitle.textContent =
    PAGE_TITLES[pageName] || "Aldispayment";


if (pageName === "dashboard") {
    refreshApplicationState();
}


if (
    pageName === "history"
    && typeof HistoryModule !== "undefined"
) {
    if (
        typeof HistoryModule.showView
        === "function"
    ) {
        HistoryModule.showView();

    } else if (
        typeof HistoryModule.render
        === "function"
    ) {
        HistoryModule.render();
    }
}


if (
    pageName === "topup"
    && typeof TopupModule !== "undefined"
) {
    TopupModule.showView();
}


if (
    pageName === "spp"
    && typeof SPPModule !== "undefined"
) {
    SPPModule.showView();
}


if (
    pageName === "bills"
    && typeof BillsModule !== "undefined"
    && typeof BillsModule.showView === "function"
) {
    BillsModule.showView();
}


if (
    pageName === "help"
    && typeof HelpModule !== "undefined"
) {
    HelpModule.showView();
}


if (
    pageName === "profile"
    && typeof ProfileModule !== "undefined"
) {
    ProfileModule.showView();
}


window.scrollTo({
    top: 0,
    behavior: "smooth"
});

closeSidebar();
}


document
    .querySelectorAll("[data-page]")
    .forEach((navigationButton) => {
        navigationButton.addEventListener(
            "click",
            (event) => {
                event.preventDefault();

                const pageName =
                    navigationButton.dataset.page;

                if (!pageName) {
                    return;
                }

                navigateToPage(pageName);
            }
        );
    });

document
    .querySelectorAll("[data-navigate]")
    .forEach((navigationButton) => {
        navigationButton.addEventListener(
            "click",
            (event) => {
                event.preventDefault();

                const pageName =
                    navigationButton.dataset.navigate;

                if (!pageName) {
                    return;
                }

                navigateToPage(pageName);
            }
        );
    });


/* =========================================================
   BALANCE
========================================================= */

function renderBalance() {
    if (appState.balanceVisible) {
        balanceValue.textContent =
            Utils.formatRupiah(appState.balance);

        balanceIcon.className =
            "fa-regular fa-eye";
    } else {
        balanceValue.textContent =
            "Rp••••••••";

        balanceIcon.className =
            "fa-regular fa-eye-slash";
    }
}


toggleBalanceButton.addEventListener(
    "click",
    () => {
        appState.balanceVisible =
            !appState.balanceVisible;

        renderBalance();
    }
);


/* =========================================================
   THEME
========================================================= */

function applyTheme(theme) {
    const isDarkTheme =
        theme === "dark";

    document.documentElement
        .classList
        .toggle("dark", isDarkTheme);

    themeIcon.className =
        isDarkTheme
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";

    localStorage.setItem(
        StorageService.keys.theme,
        isDarkTheme ? "dark" : "light"
    );
}


function initializeTheme() {
    const storedTheme =
        localStorage.getItem(
            StorageService.keys.theme
        );

    applyTheme(
        storedTheme === "dark"
            ? "dark"
            : "light"
    );
}


themeToggleButton.addEventListener(
    "click",
    () => {
        const darkModeActive =
            document.documentElement
                .classList
                .contains("dark");

        applyTheme(
            darkModeActive
                ? "light"
                : "dark"
        );
    }
);


/* =========================================================
   STATISTICS
========================================================= */

function getCurrentMonthExpense() {
    const today = new Date();

    return appState.transactions
        .filter((transaction) => {
            const transactionDate =
                new Date(
                    transaction.createdAt
                    || transaction.date
                );

            return (
                transactionDate.getMonth()
                    === today.getMonth()
                &&
                transactionDate.getFullYear()
                    === today.getFullYear()
                &&
                transaction.status === "success"
            );
        })
        .reduce((total, transaction) => {
            return (
                total
                + Number(
                    transaction.amount
                    ?? transaction.total
                    ?? 0
                )
            );
        }, 0);
}


function getPendingTransactionCount() {
    return appState.transactions.filter(
        (transaction) => {
            return transaction.status === "pending";
        }
    ).length;
}


function renderDashboardStatistics() {
    const transactions =
        StorageService.getTransactions();

    const safeTransactions =
        Array.isArray(transactions)
            ? transactions
            : [];


    /*
     * TOTAL TRANSAKSI
     */

    const totalTransactions =
        safeTransactions.length;


    /*
     * TRANSAKSI BERHASIL
     */

    const successfulTransactions =
        safeTransactions.filter(
            (transaction) =>
                transaction.status === "success"
        );


    /*
     * TRANSAKSI PENDING
     */

    const pendingTransactions =
        safeTransactions.filter(
            (transaction) =>
                transaction.status === "pending"
        );


    /*
     * TOTAL PENGELUARAN
     *
     * HANYA TRANSAKSI BERHASIL.
     */

const today =
    new Date();

const monthlySuccessfulTransactions =
    successfulTransactions.filter(
        (transaction) => {
            const transactionDate =
                new Date(
                    transaction.createdAt
                    || transaction.date
                    || 0
                );

            return (
                !Number.isNaN(
                    transactionDate.getTime()
                )
                &&
                transactionDate.getMonth()
                    === today.getMonth()
                &&
                transactionDate.getFullYear()
                    === today.getFullYear()
            );
        }
    );

const totalExpense =
    monthlySuccessfulTransactions.reduce(
        (total, transaction) => {
            return (
                total
                +
                Number(
                    transaction.amount
                    ?? transaction.total
                    ?? 0
                )
            );
        },
        0
    );


    /*
     * AMBIL ELEMEN DASHBOARD.
     */

    const totalTransactionElement =
        document.getElementById(
            "totalTransactionValue"
        );


    const successfulTransactionElement =
        document.getElementById(
            "successfulTransactionValue"
        );


    const pendingTransactionElement =
        document.getElementById(
            "pendingTransactionValue"
        );


    const monthlyExpenseElement =
        document.getElementById(
            "monthlyExpenseValue"
        );


    /*
     * UPDATE NILAI.
     *
     * VALIDASI ELEMEN AGAR TIDAK ERROR
     * JIKA ADA ELEMEN YANG BELUM TERSEDIA.
     */

    if (totalTransactionElement) {
        totalTransactionElement.textContent =
            String(totalTransactions);
    }


    if (successfulTransactionElement) {
        successfulTransactionElement.textContent =
            String(
                successfulTransactions.length
            );
    }


    if (pendingTransactionElement) {
        pendingTransactionElement.textContent =
            String(
                pendingTransactions.length
            );
    }


    if (monthlyExpenseElement) {
        monthlyExpenseElement.textContent =
            Utils.formatRupiah(
                totalExpense
            );
    }
}


/* =========================================================
   TRANSACTIONS
========================================================= */

function getTransactionStatusBadge(status) {
    const statusData = {
        success: {
            label: "Berhasil",
            className:
                "bg-emerald-100 text-emerald-700"
        },

        pending: {
            label: "Menunggu",
            className:
                "bg-amber-100 text-amber-700"
        },

        failed: {
            label: "Gagal",
            className:
                "bg-red-100 text-red-700"
        }
    };

    return (
        statusData[status]
        || statusData.pending
    );
}


function renderRecentTransactions() {
    /*
     * Selalu ambil transaksi terbaru dari localStorage.
     */

    appState.transactions =
        StorageService.getTransactions();

    recentTransactionBody.innerHTML = "";

    if (appState.transactions.length === 0) {
        recentTransactionTableWrapper
            .classList
            .add("hidden");

        emptyTransactionState
            .classList
            .remove("hidden");

        return;
    }

    recentTransactionTableWrapper
        .classList
        .remove("hidden");

    emptyTransactionState
        .classList
        .add("hidden");


    /*
     * Normalisasi dan urutkan transaksi terbaru.
     */

    const latestTransactions =
        [...appState.transactions]
            .sort((transactionA, transactionB) => {
                const dateA =
                    transactionA.createdAt
                    || transactionA.date
                    || 0;

                const dateB =
                    transactionB.createdAt
                    || transactionB.date
                    || 0;

                return (
                    new Date(dateB)
                    -
                    new Date(dateA)
                );
            })
            .slice(0, 5);


    latestTransactions.forEach((transaction) => {
        const status =
            getTransactionStatusBadge(
                transaction.status
            );


        /*
         * Ambil nominal transaksi.
         *
         * Bills/SPP/Topup dapat menggunakan
         * amount atau total.
         */

        const transactionAmount =
            Number(
                transaction.amount
                ?? transaction.total
                ?? 0
            );


        /*
         * Ambil tanggal transaksi.
         */

        const transactionDate =
            transaction.createdAt
            || transaction.date
            || null;


        /*
         * Ambil nama layanan.
         */

        const transactionService =
            transaction.service
            || transaction.category
            || "Transaksi";


        /*
         * Ambil metode pembayaran.
         */

        const paymentMethod =
            transaction.paymentMethod
            || transaction.method
            || "-";


        const row =
            document.createElement("tr");

        row.className =
            "transaction-row";


        row.innerHTML = `
            <td class="transaction-cell font-bold">
                ${Utils.escapeHTML(
                    transaction.id || "-"
                )}
            </td>

            <td class="transaction-cell">
                ${Utils.escapeHTML(
                    transactionService
                )}
            </td>

            <td class="transaction-cell text-slate-500">
                ${
                    transactionDate
                        ? Utils.formatDate(
                            transactionDate
                        )
                        : "-"
                }
            </td>

            <td class="transaction-cell">
                ${Utils.escapeHTML(
                    paymentMethod
                )}
            </td>

            <td class="transaction-cell font-bold">
                ${Utils.formatRupiah(
                    transactionAmount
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
        `;

        recentTransactionBody.appendChild(row);
    });
}


/* =========================================================
   RESIZE
========================================================= */

window.addEventListener(
    "resize",
    () => {
        if (window.innerWidth >= 1024) {
            sidebar.classList.remove(
                "-translate-x-full"
            );

            sidebarOverlay.classList.add(
                "hidden"
            );

            document.body.classList.remove(
                "overflow-hidden"
            );
        } else {
            sidebar.classList.add(
                "-translate-x-full"
            );
        }
    }
);

/* =========================================================
   PART 8A
   GLOBAL APPLICATION REFRESH
========================================================= */

function refreshApplicationUI() {
    loadApplicationState();

    renderBalance();

    renderDashboardStatistics();

    renderRecentTransactions();

    if (
        typeof HistoryModule !== "undefined"
        && typeof HistoryModule.render === "function"
    ) {
        HistoryModule.render();
    }

    if (
        typeof ProfileModule !== "undefined"
        && typeof ProfileModule.render === "function"
    ) {
        ProfileModule.render();
    }
}

/* =========================================================
   PART 9A
   TRANSACTION DATA VALIDATION
========================================================= */

function validateTransactionData(
    transaction
) {
    if (
        !transaction
        || typeof transaction !== "object"
    ) {
        console.error(
            "Part 9A: Transaction bukan object."
        );

        return false;
    }


    const transactionId =
        String(
            transaction.id || ""
        ).trim();


    const transactionAmount =
        Number(
            transaction.amount
            ?? transaction.total
            ?? 0
        );


    if (!transactionId) {
        console.error(
            "Part 9A: Transaction ID kosong."
        );

        return false;
    }


    if (
        !Number.isFinite(transactionAmount)
        || transactionAmount <= 0
    ) {
        console.error(
            "Part 9A: Nominal transaksi tidak valid.",
            transactionAmount
        );

        return false;
    }


    return true;
}

/* =========================================================
   PART 9B
   SAFE TRANSACTION STORAGE
========================================================= */

function safelyStoreTransaction(transaction) {
    if (!validateTransactionData(transaction)) {
        return false;
    }


    const savedTransaction =
        StorageService.addTransaction(
            transaction
        );


    if (!savedTransaction) {
        return false;
    }


    return true;
}

/* =========================================================
   PART 8B
   GLOBAL TRANSACTION SYNCHRONIZATION
========================================================= */

function synchronizeAfterTransaction() {
    refreshApplicationUI();

    if (
        typeof renderNotifications
        === "function"
    ) {
        renderNotifications();
    }

    console.log(
        "Part 8B: Sinkronisasi transaksi berhasil."
    );
}

/* =========================================================
   GLOBAL SEARCH
========================================================= */
let globalSearchOverlay = null;

let globalSearchResult = null;

let globalSearchTimeout = null;

function initializeGlobalSearch() {
    const topbarSearchInput =
        document.getElementById(
            "globalSearchInput"
        );

    if (!topbarSearchInput) {
        console.warn(
            "Part 8C: Input global search tidak ditemukan."
        );

        return;
    }


    /*
     * JANGAN ADA:
     *
     * globalSearchInput = topbarSearchInput;
     */


    globalSearchOverlay =
        document.createElement("div");

    globalSearchOverlay.id =
        "globalSearchOverlay";

    globalSearchOverlay.className =
        "global-search-overlay hidden";


    globalSearchOverlay.innerHTML = `
        <div class="global-search-modal">

            <div class="global-search-header">

                <i class="fa-solid fa-magnifying-glass"></i>

                <input
                    id="globalSearchModalInput"
                    type="search"
                    placeholder="Cari ID transaksi, layanan, atau pelanggan..."
                    autocomplete="off"
                >

                <button
                    type="button"
                    id="closeGlobalSearchButton"
                    aria-label="Tutup pencarian"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>

            </div>


            <div
                id="globalSearchResult"
                class="global-search-result"
            ></div>

        </div>
    `;


    document.body.appendChild(
        globalSearchOverlay
    );


    globalSearchResult =
        document.getElementById(
            "globalSearchResult"
        );


    const modalInput =
        document.getElementById(
            "globalSearchModalInput"
        );


    const closeButton =
        document.getElementById(
            "closeGlobalSearchButton"
        );


    /*
     * TOPBAR SEARCH
     */

    topbarSearchInput.addEventListener(
        "focus",
        () => {
            openGlobalSearch();
        }
    );


    topbarSearchInput.addEventListener(
        "click",
        () => {
            openGlobalSearch();
        }
    );


    /*
     * MODAL INPUT
     */

    modalInput.addEventListener(
        "input",
        () => {
            window.clearTimeout(
                globalSearchTimeout
            );


            globalSearchTimeout =
                window.setTimeout(
                    () => {
                        renderGlobalSearchResults(
                            modalInput.value
                        );
                    },
                    200
                );
        }
    );


    /*
     * CLOSE BUTTON
     */

    closeButton.addEventListener(
        "click",
        () => {
            closeGlobalSearch();
        }
    );


    /*
     * CLICK OUTSIDE
     */

    globalSearchOverlay.addEventListener(
        "click",
        (event) => {
            if (
                event.target
                === globalSearchOverlay
            ) {
                closeGlobalSearch();
            }
        }
    );

}

function openGlobalSearch() {
    if (!globalSearchOverlay) {
        return;
    }


    const modalInput =
        document.getElementById(
            "globalSearchModalInput"
        );


    globalSearchOverlay.classList.remove(
        "hidden"
    );


    document.body.classList.add(
        "overflow-hidden"
    );


    modalInput.value = "";


    renderGlobalSearchResults("");


    window.setTimeout(
        () => {
            modalInput.focus();
        },
        50
    );
}

function closeGlobalSearch() {
    if (!globalSearchOverlay) {
        return;
    }


    globalSearchOverlay.classList.add(
        "hidden"
    );


    document.body.classList.remove(
        "overflow-hidden"
    );
}

function renderGlobalSearchResults(
    keyword = ""
) {
    if (!globalSearchResult) {
        return;
    }


    const normalizedKeyword =
        keyword
            .trim()
            .toLowerCase();


    const transactions =
        [...appState.transactions]
            .sort(
                (firstTransaction, secondTransaction) => {
                    return (
                        new Date(
                            secondTransaction.createdAt
                            || secondTransaction.date
                            || 0
                        )
                        -
                        new Date(
                            firstTransaction.createdAt
                            || firstTransaction.date
                            || 0
                        )
                    );
                }
            );


    const filteredTransactions =
        normalizedKeyword
            ? transactions.filter(
                (transaction) => {
                    return [
                        transaction.id,
                        transaction.service,
                        transaction.customerName,
                        transaction.customerId
                    ]
                        .filter(Boolean)
                        .some((value) => {
                            return String(value)
                                .toLowerCase()
                                .includes(
                                    normalizedKeyword
                                );
                        });
                }
            )
            : transactions.slice(0, 5);


    if (
        filteredTransactions.length === 0
    ) {
        globalSearchResult.innerHTML = `
            <div class="global-search-empty">

                <i class="fa-solid fa-magnifying-glass"></i>

                <strong>
                    Transaksi tidak ditemukan
                </strong>

                <p>
                    Coba gunakan ID transaksi,
                    layanan, nama pelanggan,
                    atau nomor pelanggan.
                </p>

            </div>
        `;

        return;
    }


    globalSearchResult.innerHTML =
        filteredTransactions
            .slice(0, 8)
            .map((transaction) => {
                const amount =
                    Number(
                        transaction.amount
                        ?? transaction.total
                        ?? 0
                    );


                return `
                    <button
                        type="button"
                        class="global-search-item"
                        data-global-transaction-id="
                            ${Utils.escapeHTML(
                                transaction.id
                            )}
                        "
                    >

                        <div class="global-search-item-icon">
                            <i class="fa-solid fa-receipt"></i>
                        </div>


                        <div class="global-search-item-content">

                            <strong>
                                ${Utils.escapeHTML(
                                    transaction.service
                                    || "Transaksi"
                                )}
                            </strong>

                            <span>
                                ${Utils.escapeHTML(
                                    transaction.customerName
                                    || transaction.customerId
                                    || "-"
                                )}
                            </span>

                            <small>
                                ${Utils.escapeHTML(
                                    transaction.id
                                )}
                            </small>

                        </div>


                        <div class="global-search-item-amount">

                            <strong>
                                ${Utils.formatRupiah(
                                    amount
                                )}
                            </strong>

                            <span>
                                Lihat Detail
                            </span>

                        </div>

                    </button>
                `;
            })
            .join("");


    globalSearchResult
        .querySelectorAll(
            "[data-global-transaction-id]"
        )
        .forEach((button) => {
            button.addEventListener(
                "click",
                () => {
                    openTransactionFromGlobalSearch(
                        button.dataset
                            .globalTransactionId
                            .trim()
                    );
                }
            );
        });
}

function openTransactionFromGlobalSearch(
    transactionId
) {
    closeGlobalSearch();


    navigateToPage("history");


    window.setTimeout(
        () => {
            if (
                typeof HistoryModule
                    !== "undefined"
                &&
                typeof HistoryModule
                    .showTransactionDetail
                    === "function"
            ) {
                HistoryModule
                    .showTransactionDetail(
                        transactionId
                    );

                return;
            }


            UI.showToast(
                "Transaksi ditemukan. Silakan lihat pada Riwayat Transaksi.",
                "info"
            );
        },
        150
    );
}

function initializeKeyboardShortcuts() {
    document.addEventListener(
        "keydown",
        (event) => {
            const isSearchShortcut =
                (
                    event.ctrlKey
                    || event.metaKey
                )
                &&
                event.key.toLowerCase()
                    === "k";


            if (isSearchShortcut) {
                event.preventDefault();

                openGlobalSearch();

                return;
            }


            if (
                event.key === "Escape"
                &&
                globalSearchOverlay
                &&
                !globalSearchOverlay
                    .classList
                    .contains("hidden")
            ) {
                closeGlobalSearch();
            }
        }
    );


    console.log(
        "Part 8C: Keyboard Shortcut berhasil diinisialisasi."
    );
}

/* =========================================================
   PART 9A
   GLOBAL ERROR HANDLING
========================================================= */

function handleGlobalError(
    message,
    source,
    lineNumber,
    columnNumber,
    error
) {
    console.error(
        "Part 9A: Global JavaScript Error",
        {
            message,
            source,
            lineNumber,
            columnNumber,
            error
        }
    );


    /*
     * TAMPILKAN TOAST HANYA JIKA UI SUDAH SIAP
     */

    if (
        typeof UI !== "undefined"
        && UI.toastContainer
    ) {
        UI.showToast(
            "Terjadi kesalahan pada aplikasi. Silakan coba kembali.",
            "error"
        );
    }


    /*
     * FALSE = ERROR TETAP TAMPIL DI CONSOLE
     */

    return false;
}


function handleUnhandledPromiseRejection(
    event
) {
    console.error(
        "Part 9A: Unhandled Promise Rejection",
        event.reason
    );


    if (
        typeof UI !== "undefined"
        && UI.toastContainer
    ) {
        UI.showToast(
            "Proses asynchronous gagal dijalankan.",
            "error"
        );
    }
}


window.onerror = handleGlobalError;


window.addEventListener(
    "unhandledrejection",
    handleUnhandledPromiseRejection
);

/* =========================================================
   PART 9A
   SAFE MODULE INITIALIZER
========================================================= */

function safelyInitializeModule(
    moduleName,
    moduleObject
) {
    try {
        if (
            !moduleObject
            || typeof moduleObject.initialize
                !== "function"
        ) {
            console.warn(
                `Part 9A: ${moduleName} tidak memiliki initialize().`
            );

            return false;
        }


        moduleObject.initialize();


        console.log(
            `Part 9A: ${moduleName} berhasil diinisialisasi.`
        );


        return true;

    } catch (error) {
        console.error(
            `Part 9A: Gagal menginisialisasi ${moduleName}.`,
            error
        );


        if (
            typeof UI !== "undefined"
            && UI.toastContainer
        ) {
            UI.showToast(
                `${moduleName} gagal dimuat.`,
                "error"
            );
        }


        return false;
    }
}

/* =========================================================
   PROMO SYSTEM
========================================================= */

const PROMO_CONFIG = {
    cashback10: {
        id: "cashback10",
        name: "Cashback 10%",
        percentage: 10,
        maxCashback: 50000,
        allowedCategories: [
            "pln",
            "internet"
        ]
    }
};


let activePromo = null;


/* =========================================================
   GET ACTIVE PROMO
========================================================= */

function getActivePromo() {
    return activePromo;
}


/* =========================================================
   CHECK PROMO CATEGORY
========================================================= */

function isPromoValidForCategory(category) {
    if (!activePromo) {
        return false;
    }

    return activePromo
        .allowedCategories
        .includes(category);
}


/* =========================================================
   CALCULATE CASHBACK
========================================================= */

function calculateActivePromoCashback(
    category,
    amount
) {
    if (!isPromoValidForCategory(category)) {
        return 0;
    }


    const transactionAmount =
        Number(amount);


    if (
        !Number.isFinite(transactionAmount)
        || transactionAmount <= 0
    ) {
        return 0;
    }


    const calculatedCashback =
        Math.floor(
            transactionAmount
            * activePromo.percentage
            / 100
        );


    return Math.min(
        calculatedCashback,
        activePromo.maxCashback
    );
}


/* =========================================================
   CREATE PROMO INFORMATION BANNER
========================================================= */

function createPromoInformationBanner() {
    let promoBanner =
        document.getElementById(
            "activePromoBanner"
        );


    if (promoBanner) {
        return promoBanner;
    }


    const billsPage =
        document.querySelector(
            '[data-page-section="bills"]'
        );


    if (!billsPage) {
        return null;
    }


    promoBanner =
        document.createElement("div");


    promoBanner.id =
        "activePromoBanner";


    promoBanner.className =
        "hidden mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5";


    promoBanner.innerHTML = `
        <div class="flex items-start gap-4">

            <div
                class="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-100
                    text-emerald-600
                "
            >
                <i class="fa-solid fa-gift"></i>
            </div>


            <div class="min-w-0 flex-1">

                <div
                    class="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                    "
                >
                    <strong
                        class="
                            text-base
                            font-bold
                            text-emerald-800
                        "
                    >
                        Selamat! Anda mendapatkan promo
                    </strong>


                    <span
                        id="activePromoName"
                        class="
                            rounded-full
                            bg-emerald-600
                            px-3
                            py-1
                            text-xs
                            font-bold
                            text-white
                        "
                    >
                        Cashback 10%
                    </span>

                </div>


                <p
                    id="activePromoDescription"
                    class="
                        mt-2
                        text-sm
                        text-emerald-700
                    "
                >
                    Gunakan promo untuk pembayaran PLN
                    atau Internet.
                </p>


                <div
                    class="
                        mt-4
                        rounded-xl
                        bg-white
                        p-4
                    "
                >

                    <span
                        class="
                            block
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                        "
                    >
                        Cashback yang Anda dapatkan
                    </span>


                    <strong
                        id="activePromoCashbackValue"
                        class="
                            mt-1
                            block
                            text-xl
                            font-black
                            text-emerald-600
                        "
                    >
                        Menunggu tagihan dipilih
                    </strong>


                    <small
                        id="activePromoCashbackHelper"
                        class="
                            mt-1
                            block
                            text-slate-500
                        "
                    >
                        Cashback dihitung setelah tagihan ditemukan.
                    </small>

                </div>

            </div>

        </div>
    `;


    billsPage.prepend(
        promoBanner
    );


    return promoBanner;
}


/* =========================================================
   RENDER PROMO INFORMATION
========================================================= */

function renderActivePromoInformation(
    category = null,
    amount = 0
) {
    const promoBanner =
        createPromoInformationBanner();


    if (!promoBanner) {
        return;
    }


    if (!activePromo) {
        promoBanner.classList.add(
            "hidden"
        );

        return;
    }


    promoBanner.classList.remove(
        "hidden"
    );


    const promoName =
        document.getElementById(
            "activePromoName"
        );


    const promoDescription =
        document.getElementById(
            "activePromoDescription"
        );


    const cashbackValue =
        document.getElementById(
            "activePromoCashbackValue"
        );


    const cashbackHelper =
        document.getElementById(
            "activePromoCashbackHelper"
        );


    promoName.textContent =
        activePromo.name;


    if (!category) {
        promoDescription.textContent =
            "Promo berlaku untuk pembayaran PLN dan Internet.";

        cashbackValue.textContent =
            "Menunggu tagihan dipilih";

        cashbackHelper.textContent =
            `Cashback ${activePromo.percentage}% maksimal ${Utils.formatRupiah(
                activePromo.maxCashback
            )}.`;

        return;
    }


    if (
        !isPromoValidForCategory(category)
    ) {
        promoDescription.textContent =
            "Promo tidak berlaku untuk kategori tagihan yang dipilih.";

        cashbackValue.textContent =
            Utils.formatRupiah(0);

        cashbackHelper.textContent =
            "Pilih PLN atau Internet untuk menggunakan promo.";

        return;
    }


    if (
        !Number.isFinite(Number(amount))
        || Number(amount) <= 0
    ) {
        promoDescription.textContent =
            "Promo siap digunakan untuk transaksi ini.";

        cashbackValue.textContent =
            "Menunggu tagihan ditemukan";

        cashbackHelper.textContent =
            `Cashback ${activePromo.percentage}% maksimal ${Utils.formatRupiah(
                activePromo.maxCashback
            )}.`;

        return;
    }


    const cashback =
        calculateActivePromoCashback(
            category,
            amount
        );


    promoDescription.textContent =
        "Promo berhasil diterapkan pada tagihan Anda.";


    cashbackValue.textContent =
        Utils.formatRupiah(
            cashback
        );


    cashbackHelper.textContent =
        `Anda akan mendapatkan cashback ${activePromo.percentage}% setelah pembayaran berhasil.`;
}


/* =========================================================
   ACTIVATE PROMO
========================================================= */

function activatePromo(promoId) {
    const promo =
        PROMO_CONFIG[promoId];


    if (!promo) {
        UI.showToast(
            "Promo tidak ditemukan.",
            "error"
        );

        return false;
    }


    activePromo = promo;


    navigateToPage(
        "bills"
    );


    renderActivePromoInformation();


    UI.showToast(
        `Selamat! Anda mendapatkan promo ${promo.name}.`,
        "success"
    );


    return true;
}


/* =========================================================
   CLEAR ACTIVE PROMO
========================================================= */

function clearActivePromo() {
    activePromo = null;


    renderActivePromoInformation();
}


/* =========================================================
   INITIALIZE PROMO BUTTONS
========================================================= */

function initializePromoButtons() {
    const promoButtons =
        document.querySelectorAll(
            "[data-promo-id]"
        );


    promoButtons.forEach(
        (promoButton) => {
            promoButton.addEventListener(
                "click",
                (event) => {
                    event.preventDefault();


                    const promoId =
                        promoButton.dataset.promoId;


                    if (!promoId) {
                        return;
                    }


                    activatePromo(
                        promoId
                    );
                }
            );
        }
    );


    createPromoInformationBanner();


    console.log(
        `Promo System berhasil diinisialisasi. ${promoButtons.length} tombol promo ditemukan.`
    );
}

/* =========================================================
   DASHBOARD STATISTIC CARDS
   CLICKABLE TRANSACTION DETAIL
========================================================= */

function getDashboardStatisticTransactions(type) {
    const transactions =
        StorageService.getTransactions();

    const today =
        new Date();


    switch (type) {
        case "all":
            return transactions;


        case "success":
            return transactions.filter(
                (transaction) => {
                    return (
                        transaction.status
                        === "success"
                    );
                }
            );


        case "pending":
            return transactions.filter(
                (transaction) => {
                    return (
                        transaction.status
                        === "pending"
                    );
                }
            );


        case "expense":
            return transactions.filter(
                (transaction) => {
                    const transactionDate =
                        new Date(
                            transaction.createdAt
                            || transaction.date
                            || 0
                        );


                    return (
                        transaction.status
                            === "success"
                        &&
                        !Number.isNaN(
                            transactionDate.getTime()
                        )
                        &&
                        transactionDate.getMonth()
                            === today.getMonth()
                        &&
                        transactionDate.getFullYear()
                            === today.getFullYear()
                    );
                }
            );


        default:
            return [];
    }
}


function getDashboardStatisticModalConfig(type) {
    const config = {
        all: {
            title:
                "Total Transaksi",

            subtitle:
                "Daftar seluruh transaksi yang tersimpan.",

            emptyMessage:
                "Belum ada transaksi yang tersimpan."
        },


        success: {
            title:
                "Transaksi Berhasil",

            subtitle:
                "Daftar transaksi yang telah berhasil diproses.",

            emptyMessage:
                "Belum ada transaksi berhasil."
        },


        pending: {
            title:
                "Transaksi Pending",

            subtitle:
                "Daftar transaksi yang masih menunggu pembayaran.",

            emptyMessage:
                "Tidak ada transaksi pending."
        },


        expense: {
            title:
                "Rincian Total Pengeluaran",

            subtitle:
                "Transaksi berhasil pada bulan berjalan.",

            emptyMessage:
                "Belum ada pengeluaran pada bulan ini."
        }
    };


    return (
        config[type]
        || config.all
    );
}


function formatDashboardStatisticDate(dateValue) {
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
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    ).format(date);
}


function showDashboardStatisticModal(type) {
    const config =
        getDashboardStatisticModalConfig(
            type
        );


    const transactions =
        getDashboardStatisticTransactions(
            type
        )
            .slice()
            .sort(
                (
                    firstTransaction,
                    secondTransaction
                ) => {
                    return (
                        new Date(
                            secondTransaction.createdAt
                            || secondTransaction.date
                            || 0
                        )
                        -
                        new Date(
                            firstTransaction.createdAt
                            || firstTransaction.date
                            || 0
                        )
                    );
                }
            );


    const totalAmount =
        transactions.reduce(
            (
                total,
                transaction
            ) => {
                return (
                    total
                    +
                    Number(
                        transaction.amount
                        ?? transaction.total
                        ?? 0
                    )
                );
            },
            0
        );


    let modalBody = "";


    if (transactions.length === 0) {
        modalBody = `
            <div
                class="
                    py-12
                    text-center
                "
            >
                <div
                    class="
                        mx-auto
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-slate-100
                        text-slate-400
                        dark:bg-slate-800
                    "
                >
                    <i
                        class="
                            fa-solid
                            fa-receipt
                            text-xl
                        "
                    ></i>
                </div>

                <strong
                    class="
                        mt-4
                        block
                        text-base
                    "
                >
                    Tidak Ada Data
                </strong>

                <p
                    class="
                        mt-2
                        text-sm
                        text-slate-500
                        dark:text-slate-400
                    "
                >
                    ${Utils.escapeHTML(
                        config.emptyMessage
                    )}
                </p>
            </div>
        `;

    } else {
        modalBody = `
            <div
                class="
                    mb-4
                    grid
                    grid-cols-2
                    gap-3
                "
            >
                <div
                    class="
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        p-4
                        dark:border-slate-700
                        dark:bg-slate-800
                    "
                >
                    <span
                        class="
                            block
                            text-xs
                            text-slate-500
                            dark:text-slate-400
                        "
                    >
                        Jumlah Transaksi
                    </span>

                    <strong
                        class="
                            mt-1
                            block
                            text-xl
                        "
                    >
                        ${transactions.length}
                    </strong>
                </div>


                <div
                    class="
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        p-4
                        dark:border-slate-700
                        dark:bg-slate-800
                    "
                >
                    <span
                        class="
                            block
                            text-xs
                            text-slate-500
                            dark:text-slate-400
                        "
                    >
                        Total Nominal
                    </span>

                    <strong
                        class="
                            mt-1
                            block
                            text-xl
                        "
                    >
                        ${Utils.formatRupiah(
                            totalAmount
                        )}
                    </strong>
                </div>
            </div>


            <div
                class="
                    space-y-3
                "
            >
                ${transactions
                    .map(
                        (transaction) => {
                            const amount =
                                Number(
                                    transaction.amount
                                    ?? transaction.total
                                    ?? 0
                                );


                            const status =
                                getTransactionStatusBadge(
                                    transaction.status
                                );


                            return `
                                <button
                                    type="button"
                                    class="
                                        dashboard-statistic-transaction
                                        flex
                                        w-full
                                        items-center
                                        gap-4
                                        rounded-xl
                                        border
                                        border-slate-200
                                        p-4
                                        text-left
                                        transition
                                        hover:bg-slate-50
                                        dark:border-slate-700
                                        dark:hover:bg-slate-800
                                    "
                                    data-dashboard-transaction-id="${Utils.escapeHTML(
                                        transaction.id
                                        || ""
                                    )}"
                                >

                                    <div
                                        class="
                                            flex
                                            h-11
                                            w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            bg-slate-100
                                            text-slate-600
                                            dark:bg-slate-800
                                            dark:text-slate-300
                                        "
                                    >
                                        <i
                                            class="
                                                fa-solid
                                                fa-receipt
                                            "
                                        ></i>
                                    </div>


                                    <div
                                        class="
                                            min-w-0
                                            flex-1
                                        "
                                    >
                                        <strong
                                            class="
                                                block
                                                truncate
                                                text-sm
                                            "
                                        >
                                            ${Utils.escapeHTML(
                                                transaction.service
                                                || transaction.category
                                                || "Transaksi"
                                            )}
                                        </strong>


                                        <span
                                            class="
                                                mt-1
                                                block
                                                truncate
                                                text-xs
                                                text-slate-500
                                                dark:text-slate-400
                                            "
                                        >
                                            ${Utils.escapeHTML(
                                                transaction.customerName
                                                || transaction.customerId
                                                || transaction.id
                                                || "-"
                                            )}
                                        </span>


                                        <small
                                            class="
                                                mt-1
                                                block
                                                text-[11px]
                                                text-slate-400
                                            "
                                        >
                                            ${Utils.escapeHTML(
                                                formatDashboardStatisticDate(
                                                    transaction.createdAt
                                                    || transaction.date
                                                )
                                            )}
                                        </small>
                                    </div>


                                    <div
                                        class="
                                            shrink-0
                                            text-right
                                        "
                                    >
                                        <strong
                                            class="
                                                block
                                                text-sm
                                            "
                                        >
                                            ${Utils.formatRupiah(
                                                amount
                                            )}
                                        </strong>


                                        <span
                                            class="
                                                mt-1
                                                inline-block
                                                rounded-full
                                                px-2.5
                                                py-1
                                                text-[11px]
                                                font-bold
                                                ${status.className}
                                            "
                                        >
                                            ${status.label}
                                        </span>
                                    </div>

                                </button>
                            `;
                        }
                    )
                    .join("")}
            </div>
        `;
    }


    UI.openModal({
        title:
            config.title,

        subtitle:
            config.subtitle,

        body:
            modalBody,

        footer: `
            <button
                type="button"
                id="dashboardStatisticHistoryButton"
                class="secondary-action-button"
            >
                <i
                    class="
                        fa-solid
                        fa-clock-rotate-left
                    "
                ></i>

                Lihat Riwayat
            </button>


            <button
                type="button"
                id="closeDashboardStatisticButton"
                class="primary-action-button"
            >
                Tutup
            </button>
        `
    });


    const historyButton =
        document.getElementById(
            "dashboardStatisticHistoryButton"
        );


    const closeButton =
        document.getElementById(
            "closeDashboardStatisticButton"
        );


    if (historyButton) {
        historyButton.addEventListener(
            "click",
            () => {
                UI.closeModal({
                    executeCallback: false
                });


                navigateToPage(
                    "history"
                );
            }
        );
    }


    if (closeButton) {
        closeButton.addEventListener(
            "click",
            () => {
                UI.closeModal({
                    executeCallback: false
                });
            }
        );
    }


    document
        .querySelectorAll(
            "[data-dashboard-transaction-id]"
        )
        .forEach(
            (transactionButton) => {
                transactionButton
                    .addEventListener(
                        "click",
                        () => {
                            const transactionId =
                                transactionButton
                                    .dataset
                                    .dashboardTransactionId;


                            UI.closeModal({
                                executeCallback:
                                    false
                            });


                            navigateToPage(
                                "history"
                            );


                            window.setTimeout(
                                () => {
                                    if (
                                        typeof HistoryModule
                                            !== "undefined"
                                        &&
                                        typeof HistoryModule
                                            .showTransactionDetail
                                            === "function"
                                    ) {
                                        HistoryModule
                                            .showTransactionDetail(
                                                transactionId
                                            );
                                    }
                                },
                                150
                            );
                        }
                    );
            }
        );
}


function initializeDashboardStatisticCards() {
    const statisticCards = [
        {
            id:
                "totalTransactionCard",

            type:
                "all"
        },

        {
            id:
                "successfulTransactionCard",

            type:
                "success"
        },

        {
            id:
                "pendingTransactionCard",

            type:
                "pending"
        },

        {
            id:
                "monthlyExpenseCard",

            type:
                "expense"
        }
    ];


    statisticCards.forEach(
        ({
            id,
            type
        }) => {
            const card =
                document.getElementById(
                    id
                );


            if (!card) {
                console.warn(
                    `Dashboard: Kartu statistik #${id} tidak ditemukan.`
                );

                return;
            }


            card.setAttribute(
                "role",
                "button"
            );


            card.setAttribute(
                "tabindex",
                "0"
            );


            card.classList.add(
                "cursor-pointer",
                "transition",
                "hover:-translate-y-0.5",
                "hover:shadow-lg"
            );


            const openStatistic =
                () => {
                    showDashboardStatisticModal(
                        type
                    );
                };


            card.addEventListener(
                "click",
                openStatistic
            );


            card.addEventListener(
                "keydown",
                (event) => {
                    if (
                        event.key === "Enter"
                        || event.key === " "
                    ) {
                        event.preventDefault();

                        openStatistic();
                    }
                }
            );
        }
    );


    console.log(
        "Dashboard Statistic Cards berhasil diinisialisasi."
    );
}

/* =========================================================
   NOTIFICATION SYSTEM
========================================================= */

const notificationButton =
    document.getElementById(
        "notificationButton"
    );

const notificationDropdown =
    document.getElementById(
        "notificationDropdown"
    );

const notificationBadge =
    document.getElementById(
        "notificationBadge"
    );

const notificationList =
    document.getElementById(
        "notificationList"
    );

const markAllNotificationsReadButton =
    document.getElementById(
        "markAllNotificationsReadButton"
    );


function getApplicationNotifications() {
    const transactions =
        StorageService.getTransactions();

    return transactions
        .slice()
        .sort((first, second) => {
            return (
                new Date(
                    second.createdAt
                    || second.date
                    || 0
                )
                -
                new Date(
                    first.createdAt
                    || first.date
                    || 0
                )
            );
        })
        .slice(0, 8)
        .map((transaction) => {
            const amount =
                Number(
                    transaction.amount
                    ?? transaction.total
                    ?? 0
                );

            return {
                id:
                    String(
                        transaction.id || ""
                    ),

                title:
                    transaction.status === "success"
                        ? "Pembayaran Berhasil"
                        : transaction.status === "failed"
                            ? "Pembayaran Gagal"
                            : "Menunggu Pembayaran",

                message:
                    `${
                        transaction.service
                        || transaction.category
                        || "Transaksi"
                    } • ${
                        Utils.formatRupiah(amount)
                    }`,

                date:
                    transaction.createdAt
                    || transaction.date,

                status:
                    transaction.status
                    || "pending"
            };
        });
}


function getReadNotificationIds() {
    try {
        const storedData =
            JSON.parse(
                localStorage.getItem(
                    "aldispayment_read_notifications"
                )
                || "[]"
            );

        return Array.isArray(storedData)
            ? storedData
            : [];

    } catch (error) {
        console.error(
            "Gagal membaca status notifikasi.",
            error
        );

        return [];
    }
}


function saveReadNotificationIds(ids) {
    localStorage.setItem(
        "aldispayment_read_notifications",
        JSON.stringify(ids)
    );
}


function formatNotificationDate(dateValue) {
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
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    ).format(date);
}


function renderNotifications() {
    if (
        !notificationList
        || !notificationBadge
    ) {
        return;
    }

    const notifications =
        getApplicationNotifications();

    const readIds =
        getReadNotificationIds();

    const unreadNotifications =
        notifications.filter(
            (notification) => {
                return !readIds.includes(
                    notification.id
                );
            }
        );

    notificationBadge.classList.toggle(
        "hidden",
        unreadNotifications.length === 0
    );

    if (notifications.length === 0) {
        notificationList.innerHTML = `
            <div class="px-5 py-10 text-center">

                <div
                    class="
                        mx-auto
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-2xl
                        bg-slate-100
                        text-slate-400
                        dark:bg-slate-800
                    "
                >
                    <i class="fa-regular fa-bell"></i>
                </div>

                <strong class="mt-4 block text-sm">
                    Belum Ada Notifikasi
                </strong>

                <p
                    class="
                        mt-2
                        text-xs
                        leading-5
                        text-slate-500
                        dark:text-slate-400
                    "
                >
                    Aktivitas transaksi terbaru akan
                    ditampilkan di sini.
                </p>

            </div>
        `;

        return;
    }

    notificationList.innerHTML =
        notifications
            .map((notification) => {
                const isRead =
                    readIds.includes(
                        notification.id
                    );

                const iconClass =
                    notification.status === "success"
                        ? "fa-circle-check text-emerald-600"
                        : notification.status === "failed"
                            ? "fa-circle-xmark text-red-600"
                            : "fa-clock text-amber-600";

                return `
                    <button
                        type="button"
                        class="
                            notification-item
                            flex
                            w-full
                            gap-3
                            rounded-xl
                            px-3
                            py-3
                            text-left
                            transition
                            hover:bg-slate-100
                            dark:hover:bg-slate-800
                            ${
                                isRead
                                    ? ""
                                    : "bg-emerald-50 dark:bg-emerald-950/20"
                            }
                        "
                        data-notification-id="${Utils.escapeHTML(
                            notification.id
                        )}"
                    >

                        <span
                            class="
                                mt-0.5
                                flex
                                h-9
                                w-9
                                shrink-0
                                items-center
                                justify-center
                                rounded-xl
                                bg-slate-100
                                dark:bg-slate-800
                            "
                        >
                            <i
                                class="
                                    fa-solid
                                    ${iconClass}
                                "
                            ></i>
                        </span>


                        <span class="min-w-0 flex-1">

                            <strong class="block text-sm">
                                ${Utils.escapeHTML(
                                    notification.title
                                )}
                            </strong>

                            <span
                                class="
                                    mt-1
                                    block
                                    truncate
                                    text-xs
                                    text-slate-500
                                    dark:text-slate-400
                                "
                            >
                                ${Utils.escapeHTML(
                                    notification.message
                                )}
                            </span>

                            <span
                                class="
                                    mt-1.5
                                    block
                                    text-[11px]
                                    text-slate-400
                                "
                            >
                                ${Utils.escapeHTML(
                                    formatNotificationDate(
                                        notification.date
                                    )
                                )}
                            </span>

                        </span>


                        ${
                            !isRead
                                ? `
                                    <span
                                        class="
                                            mt-2
                                            h-2
                                            w-2
                                            shrink-0
                                            rounded-full
                                            bg-emerald-500
                                        "
                                    ></span>
                                `
                                : ""
                        }

                    </button>
                `;
            })
            .join("");

    notificationList
        .querySelectorAll(
            "[data-notification-id]"
        )
        .forEach((item) => {
            item.addEventListener(
                "click",
                () => {
                    const notificationId =
                        item.dataset.notificationId;

                    markNotificationAsRead(
                        notificationId
                    );

                    closeNotificationDropdown();

                    navigateToPage("history");

                    window.setTimeout(
                        () => {
                            if (
                                typeof HistoryModule
                                    !== "undefined"
                                &&
                                typeof HistoryModule
                                    .showTransactionDetail
                                    === "function"
                            ) {
                                HistoryModule
                                    .showTransactionDetail(
                                        notificationId
                                    );
                            }
                        },
                        150
                    );
                }
            );
        });
}


function markNotificationAsRead(
    notificationId
) {
    const readIds =
        getReadNotificationIds();

    if (!readIds.includes(notificationId)) {
        readIds.push(notificationId);

        saveReadNotificationIds(readIds);
    }

    renderNotifications();
}


function markAllNotificationsAsRead() {
    const notificationIds =
        getApplicationNotifications()
            .map((notification) => {
                return notification.id;
            });

    saveReadNotificationIds(
        notificationIds
    );

    renderNotifications();

    UI.showToast(
        "Semua notifikasi telah ditandai sebagai dibaca.",
        "success"
    );
}


function openNotificationDropdown() {
    if (
        !notificationDropdown
        || !notificationButton
    ) {
        return;
    }

    renderNotifications();

    notificationDropdown.classList.remove(
        "hidden"
    );

    notificationButton.setAttribute(
        "aria-expanded",
        "true"
    );
}


function closeNotificationDropdown() {
    if (
        !notificationDropdown
        || !notificationButton
    ) {
        return;
    }

    notificationDropdown.classList.add(
        "hidden"
    );

    notificationButton.setAttribute(
        "aria-expanded",
        "false"
    );
}


function toggleNotificationDropdown() {
    if (!notificationDropdown) {
        return;
    }

    const isHidden =
        notificationDropdown.classList.contains(
            "hidden"
        );

    if (isHidden) {
        openNotificationDropdown();
    } else {
        closeNotificationDropdown();
    }
}


function initializeNotificationSystem() {
    if (
        !notificationButton
        || !notificationDropdown
        || !notificationList
        || !notificationBadge
    ) {
        console.warn(
            "Notification System: Elemen HTML notifikasi tidak lengkap."
        );

        return false;
    }

    notificationButton.addEventListener(
        "click",
        (event) => {
            event.preventDefault();

            event.stopPropagation();

            toggleNotificationDropdown();
        }
    );

    notificationDropdown.addEventListener(
        "click",
        (event) => {
            event.stopPropagation();
        }
    );

    document.addEventListener(
    "click",
    () => {
        closeNotificationDropdown();
    }
);

    if (markAllNotificationsReadButton) {
        markAllNotificationsReadButton
            .addEventListener(
                "click",
                (event) => {
                    event.preventDefault();

                    event.stopPropagation();

                    markAllNotificationsAsRead();
                }
            );
    }

    document.addEventListener(
        "keydown",
        (event) => {
            if (event.key === "Escape") {
                closeNotificationDropdown();
            }
        }
    );

    renderNotifications();

    console.log(
        "Notification System berhasil diinisialisasi."
    );

    return true;
}


/* =========================================================
   APPLICATION INITIALIZATION
========================================================= */

function initializeApplication() {
    try {
        StorageService.initialize();

        UI.initialize();


        /*
         * MODULE INITIALIZATION
         */

        safelyInitializeModule(
            "BillsModule",
            BillsModule
        );

        safelyInitializeModule(
            "SPPModule",
            SPPModule
        );

        safelyInitializeModule(
            "HistoryModule",
            HistoryModule
        );

        safelyInitializeModule(
            "TopupModule",
            TopupModule
        );

        safelyInitializeModule(
            "HelpModule",
            HelpModule
        );

        safelyInitializeModule(
            "ProfileModule",
            ProfileModule
        );


        /*
         * GLOBAL APPLICATION FEATURES
         */

        initializeTheme();

        renderCurrentDate();

        initializeGlobalSearch();

        initializeKeyboardShortcuts();

        initializePromoButtons();

        initializeDashboardStatisticCards();

        initializeNotificationSystem();


        /*
         * HALAMAN AWAL
         */

        navigateToPage(
            "dashboard"
        );


        console.log(
            "Aldispayment Part 9A berhasil dijalankan."
        );

    } catch (error) {
        console.error(
            "Part 9A: Aplikasi gagal diinisialisasi.",
            error
        );

        if (
            typeof UI !== "undefined"
            && UI.toastContainer
        ) {
            UI.showToast(
                "Aplikasi gagal dimuat dengan sempurna.",
                "error",
                6000
            );
        }
    }
}


document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);
