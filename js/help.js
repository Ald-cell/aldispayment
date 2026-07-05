"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 6C - HELP & FAQ MODULE
========================================================= */

const HelpModule = {
    helpPage: null,

    searchForm: null,
    searchInput: null,
    searchResultInfo: null,

    topicCards: [],
    faqItems: [],
    faqQuestions: [],

    resetFilterButton: null,
    emptyState: null,
    contactSupportButton: null,

    currentCategory: "all",
    currentSearch: "",


    initialize() {
        this.cacheElements();

        if (!this.helpPage) {
            console.warn(
                "HelpModule: #helpPage tidak ditemukan."
            );

            return;
        }

        this.bindEvents();

        this.resetState();

        console.log(
            "HelpModule Part 6C berhasil dimuat."
        );
    },


    /* =====================================================
       CACHE ELEMENTS
    ===================================================== */

    cacheElements() {
        this.helpPage =
            document.getElementById("helpPage");

        this.searchForm =
            document.getElementById("helpSearchForm");

        this.searchInput =
            document.getElementById("helpSearchInput");

        this.searchResultInfo =
            document.getElementById(
                "helpSearchResultInfo"
            );

        this.topicCards = [
            ...document.querySelectorAll(
                ".help-topic-card"
            )
        ];

        this.faqItems = [
            ...document.querySelectorAll(
                ".help-faq-item"
            )
        ];

        this.faqQuestions = [
            ...document.querySelectorAll(
                ".help-faq-question"
            )
        ];

        this.resetFilterButton =
            document.getElementById(
                "resetHelpFilterButton"
            );

        this.emptyState =
            document.getElementById(
                "helpEmptyState"
            );

        this.contactSupportButton =
            document.getElementById(
                "contactSupportButton"
            );
    },


    /* =====================================================
       EVENTS
    ===================================================== */

    bindEvents() {
        this.searchForm.addEventListener(
            "submit",
            (event) => {
                event.preventDefault();

                this.handleSearch();

                this.scrollToFAQ();
            }
        );


        this.searchInput.addEventListener(
            "input",
            () => {
                this.handleSearch();
            }
        );


        this.faqQuestions.forEach((question) => {
            question.addEventListener(
                "click",
                () => {
                    this.toggleFAQ(question);
                }
            );
        });


        this.topicCards.forEach((card) => {
            card.addEventListener(
                "click",
                () => {
                    this.filterByCategory(
                        card.dataset.helpCategory
                    );
                }
            );
        });


        this.resetFilterButton.addEventListener(
            "click",
            () => {
                this.resetFilters();

                this.searchInput.focus();
            }
        );


        this.contactSupportButton.addEventListener(
            "click",
            () => {
                this.showSupportModal();
            }
        );
    },


    /* =====================================================
       ACCORDION
    ===================================================== */

    toggleFAQ(question) {
        const faqItem =
            question.closest(".help-faq-item");

        if (!faqItem) {
            return;
        }

        const answer =
            faqItem.querySelector(
                ".help-faq-answer"
            );

        const isCurrentlyOpen =
            faqItem.classList.contains("active");


        /*
         * Tutup seluruh FAQ terlebih dahulu.
         * Dengan demikian hanya satu FAQ terbuka.
         */

        this.closeAllFAQ();


        if (isCurrentlyOpen) {
            return;
        }


        faqItem.classList.add("active");

        answer.classList.remove("hidden");

        question.setAttribute(
            "aria-expanded",
            "true"
        );
    },


    closeAllFAQ() {
        this.faqItems.forEach((faqItem) => {
            faqItem.classList.remove("active");

            const question =
                faqItem.querySelector(
                    ".help-faq-question"
                );

            const answer =
                faqItem.querySelector(
                    ".help-faq-answer"
                );


            if (question) {
                question.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }


            if (answer) {
                answer.classList.add("hidden");
            }
        });
    },


    /* =====================================================
       SEARCH
    ===================================================== */

    normalizeSearchValue(value) {
        return String(value || "")
            .trim()
            .toLowerCase();
    },


    handleSearch() {
        this.currentSearch =
            this.normalizeSearchValue(
                this.searchInput.value
            );

        this.applyFilters();
    },


    getFAQSearchText(faqItem) {
        const customSearchText =
            faqItem.dataset.helpSearch || "";

        const questionElement =
            faqItem.querySelector(
                ".help-faq-question span"
            );

        const answerElement =
            faqItem.querySelector(
                ".help-faq-answer"
            );


        return [
            customSearchText,

            questionElement
                ? questionElement.textContent
                : "",

            answerElement
                ? answerElement.textContent
                : ""
        ]
            .join(" ")
            .toLowerCase();
    },


    /* =====================================================
       CATEGORY FILTER
    ===================================================== */

    filterByCategory(category) {
        if (!category) {
            return;
        }


        if (this.currentCategory === category) {
            this.currentCategory = "all";
        } else {
            this.currentCategory = category;
        }


        this.topicCards.forEach((card) => {
            card.classList.toggle(
                "active",
                card.dataset.helpCategory
                    === this.currentCategory
            );
        });


        this.closeAllFAQ();

        this.applyFilters();

        this.scrollToFAQ();
    },


    /* =====================================================
       APPLY FILTERS
    ===================================================== */

    applyFilters() {
        let visibleCount = 0;


        this.faqItems.forEach((faqItem) => {
            const itemCategory =
                faqItem.dataset.helpCategory;

            const matchesCategory =
                this.currentCategory === "all"
                || itemCategory
                    === this.currentCategory;


            const faqSearchText =
                this.getFAQSearchText(faqItem);


            const matchesSearch =
                this.currentSearch === ""
                || faqSearchText.includes(
                    this.currentSearch
                );


            const shouldShow =
                matchesCategory
                && matchesSearch;


            faqItem.classList.toggle(
                "hidden",
                !shouldShow
            );


            if (shouldShow) {
                visibleCount += 1;
            }
        });


        this.updateFilterInformation(
            visibleCount
        );


        this.emptyState.classList.toggle(
            "hidden",
            visibleCount !== 0
        );


        this.resetFilterButton.classList.toggle(
            "hidden",
            this.currentCategory === "all"
            && this.currentSearch === ""
        );
    },


    /* =====================================================
       RESULT INFORMATION
    ===================================================== */

    updateFilterInformation(visibleCount) {
        const hasSearch =
            this.currentSearch !== "";

        const hasCategory =
            this.currentCategory !== "all";


        if (!hasSearch && !hasCategory) {
            this.searchResultInfo.textContent = "";

            this.searchResultInfo.classList.add(
                "hidden"
            );

            return;
        }


        let message =
            `${visibleCount} bantuan ditemukan`;


        if (hasSearch) {
            message +=
                ` untuk pencarian "${this.searchInput.value.trim()}"`;
        }


        if (hasCategory) {
            const categoryNames = {
                payment: "Pembayaran",
                spp: "SPP Mahasiswa",
                topup: "Pulsa & Paket Data",
                account: "Akun & Keamanan"
            };


            message +=
                ` pada kategori ${
                    categoryNames[
                        this.currentCategory
                    ] || this.currentCategory
                }`;
        }


        message += ".";


        this.searchResultInfo.textContent =
            message;


        this.searchResultInfo.classList.remove(
            "hidden"
        );
    },


    /* =====================================================
       RESET FILTER
    ===================================================== */

    resetFilters() {
        this.currentCategory = "all";

        this.currentSearch = "";

        this.searchInput.value = "";


        this.topicCards.forEach((card) => {
            card.classList.remove("active");
        });


        this.closeAllFAQ();

        this.applyFilters();
    },


    /* =====================================================
       SCROLL
    ===================================================== */

    scrollToFAQ() {
        const faqSection =
            document.getElementById(
                "helpFAQSection"
            );


        if (!faqSection) {
            return;
        }


        window.setTimeout(() => {
            faqSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 100);
    },


    /* =====================================================
       SUPPORT MODAL
    ===================================================== */

    showSupportModal() {
        UI.openModal({
            title: "Dukungan Aldispayment",

            subtitle:
                "Pusat Bantuan Aplikasi",

            body: `
                <div class="help-support-modal">

                    <div class="help-support-modal-icon">
                        <i class="fa-solid fa-headset"></i>
                    </div>


                    <h3>
                        Tim Dukungan Siap Membantu
                    </h3>


                    <p>
                        Aldispayment saat ini merupakan
                        aplikasi simulasi frontend untuk
                        kebutuhan pembelajaran dan
                        demonstrasi project.
                    </p>


                    <div class="help-support-contact-list">

                        <div>
                            <i class="fa-solid fa-envelope"></i>

                            <div>
                                <span>Email Dukungan</span>

                                <strong>
                                    support@aldispayment.test
                                </strong>
                            </div>
                        </div>


                        <div>
                            <i class="fa-solid fa-phone"></i>

                            <div>
                                <span>Telepon Simulasi</span>

                                <strong>
                                    021-555-ALDIS
                                </strong>
                            </div>
                        </div>


                        <div>
                            <i class="fa-solid fa-clock"></i>

                            <div>
                                <span>Jam Operasional</span>

                                <strong>
                                    Senin - Jumat,
                                    08.00 - 17.00 WIB
                                </strong>
                            </div>
                        </div>

                    </div>


                    <div class="help-support-notice">
                        <i class="fa-solid fa-circle-info"></i>

                        <p>
                            Informasi kontak pada halaman ini
                            hanya digunakan untuk simulasi
                            antarmuka aplikasi.
                        </p>
                    </div>

                </div>
            `,

            footer: `
                <button
                    type="button"
                    id="closeHelpSupportButton"
                    class="primary-action-button"
                >
                    <i class="fa-solid fa-check"></i>

                    Mengerti
                </button>
            `
        });


        document
            .getElementById(
                "closeHelpSupportButton"
            )
            .addEventListener(
                "click",
                () => {
                    UI.closeModal();
                }
            );
    },


    /* =====================================================
       STATE
    ===================================================== */

    resetState() {
        this.currentCategory = "all";

        this.currentSearch = "";

        this.searchInput.value = "";


        this.topicCards.forEach((card) => {
            card.classList.remove("active");
        });


        this.closeAllFAQ();

        this.applyFilters();
    },


    showView() {
        /*
         * Tidak mereset pencarian setiap kali halaman dibuka.
         * Pengguna dapat kembali ke halaman Bantuan
         * tanpa kehilangan filter yang sedang digunakan.
         */

        this.applyFilters();
    }
};