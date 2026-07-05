"use strict";

/* =========================================================
   ALDISPAYMENT
   REUSABLE UI COMPONENTS
   PART 9D
========================================================= */

const UI = {
    modalCloseCallback: null,
    isExecutingModalCloseCallback: false,

    toastContainer: null,
    loadingOverlay: null,
    modalOverlay: null,

    lastFocusedElement: null,

    isModalKeyboardListenerInitialized: false,


    initialize() {
    this.createToastContainer();

    this.createLoadingOverlay();

    this.createModal();

    this.initializeModalKeyboardHandler();

    console.log(
        "UI berhasil diinisialisasi."
    );
},


    /* =====================================================
       TOAST
    ===================================================== */

    createToastContainer() {
        const existingContainer =
            document.getElementById(
                "toastContainer"
            );


        if (existingContainer) {
            this.toastContainer =
                existingContainer;


            this.toastContainer.setAttribute(
                "aria-live",
                "polite"
            );


            this.toastContainer.setAttribute(
                "aria-atomic",
                "true"
            );


            return;
        }


        const container =
            document.createElement("div");


        container.id =
            "toastContainer";


        container.className =
            "toast-container";


        container.setAttribute(
            "aria-live",
            "polite"
        );


        container.setAttribute(
            "aria-atomic",
            "true"
        );


        document.body.appendChild(
            container
        );


        this.toastContainer =
            container;
    },


    showToast(
    message,
    type = "info",
    duration = 3500
) {
    if (!this.toastContainer) {
        this.createToastContainer();
    }

    const toastConfig = {
        success: {
            icon: "fa-circle-check",
            title: "Berhasil"
        },

        error: {
            icon: "fa-circle-xmark",
            title: "Terjadi Kesalahan"
        },

        warning: {
            icon: "fa-triangle-exclamation",
            title: "Perhatian"
        },

        info: {
            icon: "fa-circle-info",
            title: "Informasi"
        }
    };

    const safeType =
        Object.prototype.hasOwnProperty.call(
            toastConfig,
            type
        )
            ? type
            : "info";

    const config =
        toastConfig[safeType];

    const toast =
        document.createElement("div");

    toast.className =
        `app-toast toast-${safeType}`;

    toast.setAttribute(
        "role",
        safeType === "error"
            ? "alert"
            : "status"
    );

    toast.innerHTML = `
        <div class="toast-icon">
            <i
                class="fa-solid ${config.icon}"
                aria-hidden="true"
            ></i>
        </div>

        <div class="toast-content">
            <strong>
                ${config.title}
            </strong>

            <p>
                ${Utils.escapeHTML(
                    String(message ?? "")
                )}
            </p>
        </div>

        <button
            type="button"
            class="toast-close-button"
            aria-label="Tutup notifikasi"
        >
            <i
                class="fa-solid fa-xmark"
                aria-hidden="true"
            ></i>
        </button>
    `;

    this.toastContainer.appendChild(
        toast
    );

    requestAnimationFrame(() => {
        toast.classList.add(
            "toast-visible"
        );
    });

    let toastRemoved =
        false;

    const removeToast = () => {
        if (toastRemoved) {
            return;
        }

        toastRemoved = true;

        toast.classList.remove(
            "toast-visible"
        );

        window.setTimeout(
            () => {
                toast.remove();
            },
            300
        );
    };

    const closeButton =
        toast.querySelector(
            ".toast-close-button"
        );

    if (closeButton) {
        closeButton.addEventListener(
            "click",
            removeToast
        );
    }

    window.setTimeout(
        removeToast,
        Math.max(
            0,
            Number(duration) || 3500
        )
    );
},


    /* =====================================================
       LOADING
    ===================================================== */

    createLoadingOverlay() {
        const existingOverlay =
            document.getElementById(
                "loadingOverlay"
            );


        if (existingOverlay) {
            this.loadingOverlay =
                existingOverlay;


            this.configureLoadingAccessibility();


            return;
        }


        const overlay =
            document.createElement("div");


        overlay.id =
            "loadingOverlay";


        overlay.className =
            "app-loading-overlay hidden";


        overlay.innerHTML = `
            <div class="loading-card">
                <div
                    class="loading-spinner"
                    aria-hidden="true"
                ></div>

                <h3 id="loadingTitle">
                    Memproses...
                </h3>

                <p id="loadingMessage">
                    Mohon tunggu sebentar.
                </p>
            </div>
        `;


        document.body.appendChild(
            overlay
        );


        this.loadingOverlay =
            overlay;


        this.configureLoadingAccessibility();
    },


    configureLoadingAccessibility() {
        if (!this.loadingOverlay) {
            return;
        }


        this.loadingOverlay.setAttribute(
            "role",
            "status"
        );


        this.loadingOverlay.setAttribute(
            "aria-live",
            "polite"
        );


        this.loadingOverlay.setAttribute(
            "aria-busy",
            "false"
        );


        this.loadingOverlay.setAttribute(
            "aria-labelledby",
            "loadingTitle"
        );


        this.loadingOverlay.setAttribute(
            "aria-describedby",
            "loadingMessage"
        );
    },


    showLoading(
        title = "Memproses...",
        message = "Mohon tunggu sebentar."
    ) {
        document.getElementById(
            "loadingTitle"
        ).textContent = title;


        document.getElementById(
            "loadingMessage"
        ).textContent = message;


        this.loadingOverlay.setAttribute(
            "aria-busy",
            "true"
        );


        this.loadingOverlay.classList.remove(
            "hidden"
        );


        document.body.classList.add(
            "overflow-hidden"
        );
    },


    hideLoading() {
        this.loadingOverlay.setAttribute(
            "aria-busy",
            "false"
        );


        this.loadingOverlay.classList.add(
            "hidden"
        );


        /*
         * JANGAN HAPUS overflow-hidden
         * JIKA MODAL MASIH TERBUKA.
         */

        if (!this.isModalOpen()) {
            document.body.classList.remove(
                "overflow-hidden"
            );
        }
    },


    /* =====================================================
       MODAL
    ===================================================== */

    createModal() {
    let overlay =
        document.getElementById(
            "appModalOverlay"
        );

    if (!overlay) {
        overlay =
            document.createElement("div");

        overlay.id =
            "appModalOverlay";

        overlay.className =
            "app-modal-overlay hidden";

        overlay.innerHTML = `
            <div
                class="app-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="appModalTitle"
                aria-describedby="appModalSubtitle"
                tabindex="-1"
            >
                <div class="app-modal-header">

                    <div>
                        <h3 id="appModalTitle">
                            Informasi
                        </h3>

                        <p id="appModalSubtitle">
                            Aldispayment
                        </p>
                    </div>

                    <button
                        id="closeAppModalButton"
                        type="button"
                        class="app-modal-close"
                        aria-label="Tutup modal"
                    >
                        <i
                            class="fa-solid fa-xmark"
                            aria-hidden="true"
                        ></i>
                    </button>

                </div>

                <div
                    id="appModalBody"
                    class="app-modal-body"
                ></div>

                <div
                    id="appModalFooter"
                    class="app-modal-footer"
                ></div>

            </div>
        `;

        document.body.appendChild(
            overlay
        );
    }


    this.modalOverlay =
        overlay;


    this.configureModalAccessibility();


    /*
     * PASANG EVENT HANYA SEKALI.
     */

    if (
        overlay.dataset
            .uiModalEventsInitialized
        !== "true"
    ) {
        const closeButton =
            overlay.querySelector(
                "#closeAppModalButton"
            );


        if (closeButton) {
            closeButton.addEventListener(
                "click",
                () => {
                    this.closeModal();
                }
            );
        }


        overlay.addEventListener(
            "click",
            (event) => {
                if (
                    event.target
                    === overlay
                ) {
                    this.closeModal();
                }
            }
        );


        overlay.dataset
            .uiModalEventsInitialized =
            "true";
    }
},


    configureModalAccessibility() {
        if (!this.modalOverlay) {
            return;
        }


        const modal =
            this.modalOverlay.querySelector(
                ".app-modal"
            );


        if (!modal) {
            return;
        }


        modal.setAttribute(
            "role",
            "dialog"
        );


        modal.setAttribute(
            "aria-modal",
            "true"
        );


        modal.setAttribute(
            "aria-labelledby",
            "appModalTitle"
        );


        modal.setAttribute(
            "aria-describedby",
            "appModalSubtitle"
        );


        modal.setAttribute(
            "tabindex",
            "-1"
        );
    },


    isModalOpen() {
        return Boolean(
            this.modalOverlay
            && !this.modalOverlay
                .classList
                .contains("hidden")
        );
    },


    saveCurrentFocus() {
        const activeElement =
            document.activeElement;


        if (
            activeElement
            && activeElement !== document.body
            && typeof activeElement.focus
                === "function"
        ) {
            this.lastFocusedElement =
                activeElement;
        }
    },


    restoreLastFocus() {
        const element =
            this.lastFocusedElement;


        this.lastFocusedElement =
            null;


        if (
            !element
            || !document.body.contains(element)
            || typeof element.focus
                !== "function"
        ) {
            return;
        }


        window.setTimeout(() => {
            element.focus();
        }, 50);
    },


    getModalFocusableElements() {
        if (!this.modalOverlay) {
            return [];
        }


        return Array
            .from(
                this.modalOverlay
                    .querySelectorAll(
                        [
                            "button:not([disabled])",
                            "input:not([disabled])",
                            "select:not([disabled])",
                            "textarea:not([disabled])",
                            "a[href]",
                            "[tabindex]:not([tabindex='-1'])"
                        ].join(",")
                    )
            )
            .filter((element) => {
                return (
                    element.offsetParent !== null
                );
            });
    },


    focusModal() {
        if (!this.isModalOpen()) {
            return;
        }


        const focusableElements =
            this.getModalFocusableElements();


        if (
            focusableElements.length > 0
        ) {
            focusableElements[0].focus();

            return;
        }


        const modal =
            this.modalOverlay.querySelector(
                ".app-modal"
            );


        if (modal) {
            modal.focus();
        }
    },


    handleModalFocusTrap(event) {
        if (
            event.key !== "Tab"
            || !this.isModalOpen()
        ) {
            return;
        }


        const focusableElements =
            this.getModalFocusableElements();


        if (
            focusableElements.length === 0
        ) {
            event.preventDefault();

            this.focusModal();

            return;
        }


        const firstElement =
            focusableElements[0];


        const lastElement =
            focusableElements[
                focusableElements.length - 1
            ];


        /*
         * JIKA FOCUS BERADA DI LUAR MODAL,
         * KEMBALIKAN KE MODAL.
         */

        if (
            !this.modalOverlay.contains(
                document.activeElement
            )
        ) {
            event.preventDefault();

            firstElement.focus();

            return;
        }


        if (
            event.shiftKey
            && document.activeElement
                === firstElement
        ) {
            event.preventDefault();

            lastElement.focus();

            return;
        }


        if (
            !event.shiftKey
            && document.activeElement
                === lastElement
        ) {
            event.preventDefault();

            firstElement.focus();
        }
    },


    initializeModalKeyboardHandler() {
        if (
            this.isModalKeyboardListenerInitialized
        ) {
            return;
        }


        document.addEventListener(
            "keydown",
            (event) => {
                if (!this.isModalOpen()) {
                    return;
                }


                if (event.key === "Escape") {
                    event.preventDefault();

                    this.closeModal();

                    return;
                }


                this.handleModalFocusTrap(
                    event
                );
            }
        );


        this.isModalKeyboardListenerInitialized =
            true;
    },


    openModal({
    title = "Informasi",
    subtitle = "Aldispayment",
    body = "",
    footer = "",
    onClose = null
} = {}) {
    /*
     * PASTIKAN MODAL SUDAH TERSEDIA.
     */

    if (
        !this.modalOverlay
        || !document.body.contains(
            this.modalOverlay
        )
    ) {
        this.createModal();
    }


    /*
     * AMBIL ELEMEN DARI MODAL AKTIF.
     */

    const titleElement =
        this.modalOverlay.querySelector(
            "#appModalTitle"
        );

    const subtitleElement =
        this.modalOverlay.querySelector(
            "#appModalSubtitle"
        );

    const bodyElement =
        this.modalOverlay.querySelector(
            "#appModalBody"
        );

    const footerElement =
        this.modalOverlay.querySelector(
            "#appModalFooter"
        );


    /*
     * VALIDASI STRUKTUR MODAL.
     */

    if (
        !titleElement
        || !subtitleElement
        || !bodyElement
        || !footerElement
    ) {
        console.error(
            "UI: Struktur modal tidak lengkap."
        );

        this.showToast(
            "Komponen modal tidak dapat ditampilkan.",
            "error"
        );

        return false;
    }


    /*
     * SIMPAN FOCUS HANYA JIKA
     * MODAL BELUM TERBUKA.
     */

    if (!this.isModalOpen()) {
        this.saveCurrentFocus();
    }


    /*
     * SIMPAN CALLBACK KHUSUS MODAL.
     */

    this.modalCloseCallback =
        typeof onClose === "function"
            ? onClose
            : null;


    this.isExecutingModalCloseCallback =
        false;


    /*
     * UPDATE ISI MODAL.
     */

    titleElement.textContent =
        String(title ?? "");

    subtitleElement.textContent =
        String(subtitle ?? "");

    bodyElement.innerHTML =
        String(body ?? "");

    footerElement.innerHTML =
        String(footer ?? "");


    /*
     * TAMPILKAN MODAL.
     */

    this.modalOverlay.classList.remove(
        "hidden"
    );


    document.body.classList.add(
        "overflow-hidden"
    );


    window.setTimeout(
        () => {
            this.focusModal();
        },
        50
    );


    return true;
},


closeModal({
    executeCallback = true
} = {}) {
    if (!this.isModalOpen()) {
        return;
    }


    /*
     * SIMPAN CALLBACK SEBELUM
     * STATE MODAL DIBERSIHKAN.
     */

    const closeCallback =
        this.modalCloseCallback;


    /*
     * BERSIHKAN CALLBACK SEGERA.
     *
     * MENCEGAH CALLBACK BERJALAN
     * DUA KALI JIKA closeModal()
     * DIPANGGIL DARI DALAM CALLBACK.
     */

    this.modalCloseCallback = null;


    /*
     * TUTUP MODAL.
     */

    this.modalOverlay.classList.add(
        "hidden"
    );


    /*
     * BERSIHKAN KONTEN MODAL.
     */

    const modalBody =
        document.getElementById(
            "appModalBody"
        );


    const modalFooter =
        document.getElementById(
            "appModalFooter"
        );


    if (modalBody) {
        modalBody.innerHTML = "";
    }


    if (modalFooter) {
        modalFooter.innerHTML = "";
    }


    /*
     * JANGAN HAPUS overflow-hidden
     * JIKA LOADING MASIH TERBUKA.
     */

    if (
        !this.loadingOverlay
        || this.loadingOverlay
            .classList
            .contains("hidden")
    ) {
        document.body.classList.remove(
            "overflow-hidden"
        );
    }


    /*
     * KEMBALIKAN FOCUS.
     */

    this.restoreLastFocus();


    /*
     * JALANKAN CALLBACK TERAKHIR.
     */

    if (
        executeCallback
        && typeof closeCallback === "function"
        && !this.isExecutingModalCloseCallback
    ) {
        this.isExecutingModalCloseCallback =
            true;


        try {
            closeCallback();

        } catch (error) {
            console.error(
                "UI: Error pada callback penutupan modal.",
                error
            );

        } finally {
            this.isExecutingModalCloseCallback =
                false;
        }
    }
},


    /* =====================================================
       FORM ERROR
    ===================================================== */

    showFieldError(
        inputElement,
        errorElement,
        message
    ) {
        inputElement.classList.add(
            "input-error"
        );


        inputElement.setAttribute(
            "aria-invalid",
            "true"
        );


        errorElement.textContent =
            message;


        errorElement.classList.remove(
            "hidden"
        );
    },


    clearFieldError(
        inputElement,
        errorElement
    ) {
        inputElement.classList.remove(
            "input-error"
        );


        inputElement.setAttribute(
            "aria-invalid",
            "false"
        );


        errorElement.textContent =
            "";


        errorElement.classList.add(
            "hidden"
        );
    }
};