"use strict";

/* =========================================================
   ALDISPAYMENT
   PART 7C - PROFILE MODULE
========================================================= */

const ProfileModule = {
    profilePage: null,

    profileAvatar: null,
    profileDisplayName: null,
    profileDisplayRole: null,
    profileDisplayNim: null,
    profileDisplayBalance: null,
    profileDisplayReward: null,

    profileTotalTransaction: null,
    profileSuccessfulTransaction: null,
    profileTotalExpense: null,
    profileRewardPoint: null,

    profileInformationName: null,
    profileInformationNim: null,
    profileInformationRole: null,

    editProfileButton: null,
    themeToggleButton: null,
    resetApplicationDataButton: null,


    initialize() {
        this.cacheElements();

        if (!this.profilePage) {
            console.warn(
                "ProfileModule: #profilePage tidak ditemukan."
            );

            return;
        }

        this.bindEvents();

        this.render();

        console.log(
            "ProfileModule Part 7C berhasil dimuat."
        );
    },


    /* =====================================================
       CACHE ELEMENTS
    ===================================================== */

    cacheElements() {
        this.profilePage =
            document.getElementById("profilePage");

        this.profileAvatar =
            document.getElementById("profileAvatar");

        this.profileDisplayName =
            document.getElementById(
                "profileDisplayName"
            );

        this.profileDisplayRole =
            document.getElementById(
                "profileDisplayRole"
            );

        this.profileDisplayNim =
            document.getElementById(
                "profileDisplayNim"
            );

        this.profileDisplayBalance =
            document.getElementById(
                "profileDisplayBalance"
            );

        this.profileDisplayReward =
            document.getElementById(
                "profileDisplayReward"
            );


        this.profileTotalTransaction =
            document.getElementById(
                "profileTotalTransaction"
            );

        this.profileSuccessfulTransaction =
            document.getElementById(
                "profileSuccessfulTransaction"
            );

        this.profileTotalExpense =
            document.getElementById(
                "profileTotalExpense"
            );

        this.profileRewardPoint =
            document.getElementById(
                "profileRewardPoint"
            );


        this.profileInformationName =
            document.getElementById(
                "profileInformationName"
            );

        this.profileInformationNim =
            document.getElementById(
                "profileInformationNim"
            );

        this.profileInformationRole =
            document.getElementById(
                "profileInformationRole"
            );


        this.editProfileButton =
            document.getElementById(
                "editProfileButton"
            );

        this.themeToggleButton =
            document.getElementById(
                "profileThemeToggleButton"
            );

        this.resetApplicationDataButton =
            document.getElementById(
                "resetApplicationDataButton"
            );
    },


    /* =====================================================
       EVENTS
    ===================================================== */

    bindEvents() {
        this.editProfileButton.addEventListener(
            "click",
            () => {
                this.showEditProfileModal();
            }
        );


        this.themeToggleButton.addEventListener(
            "click",
            () => {
                this.toggleTheme();
            }
        );


        this.resetApplicationDataButton.addEventListener(
            "click",
            () => {
                this.showResetConfirmation();
            }
        );
    },


    /* =====================================================
       USER DATA
    ===================================================== */

    getUser() {
        const storedUser =
            StorageService.get(
                StorageService.keys.user,
                StorageService.defaults.user
            );

        return {
            ...StorageService.defaults.user,
            ...(storedUser || {})
        };
    },


    saveUser(user) {
        return StorageService.set(
            StorageService.keys.user,
            user
        );
    },


    /* =====================================================
       PROFILE INITIALS
    ===================================================== */

    getInitials(name) {
        const words = String(name || "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        if (words.length === 0) {
            return "AP";
        }

        if (words.length === 1) {
            return words[0]
                .slice(0, 2)
                .toUpperCase();
        }

        return (
            words[0][0]
            + words[words.length - 1][0]
        ).toUpperCase();
    },


    /* =====================================================
       STATISTICS
    ===================================================== */

    getStatistics() {
        const transactions =
            StorageService.getTransactions();

        const successfulTransactions =
            transactions.filter((transaction) => {
                return (
                    transaction.status === "success"
                    || transaction.status === "paid"
                );
            });


        const totalExpense =
            successfulTransactions.reduce(
                (total, transaction) => {
                    return total + Number(
                        transaction.total
                        ?? transaction.amount
                        ?? 0
                    );
                },
                0
            );


        return {
            totalTransaction:
                transactions.length,

            successfulTransaction:
                successfulTransactions.length,

            totalExpense:
                totalExpense,

            rewardPoint:
                StorageService.getRewardPoint()
        };
    },


    /* =====================================================
       RENDER
    ===================================================== */

    render() {
        const user = this.getUser();

        const balance =
            StorageService.getBalance();

        const statistics =
            this.getStatistics();


        this.profileAvatar.textContent =
            this.getInitials(user.name);


        this.profileDisplayName.textContent =
            user.name;

        this.profileDisplayRole.textContent =
            user.role;

        this.profileDisplayNim.textContent =
            user.nim;


        this.profileDisplayBalance.textContent =
            Utils.formatRupiah(balance);

        this.profileDisplayReward.textContent =
            `${new Intl.NumberFormat("id-ID")
                .format(statistics.rewardPoint)} Poin`;


        this.profileTotalTransaction.textContent =
            statistics.totalTransaction;

        this.profileSuccessfulTransaction.textContent =
            statistics.successfulTransaction;

        this.profileTotalExpense.textContent =
            Utils.formatRupiah(
                statistics.totalExpense
            );

        this.profileRewardPoint.textContent =
            new Intl.NumberFormat("id-ID")
                .format(statistics.rewardPoint);


        this.profileInformationName.textContent =
            user.name;

        this.profileInformationNim.textContent =
            user.nim;

        this.profileInformationRole.textContent =
            user.role;


        this.renderThemeState();
    },


    /* =====================================================
       EDIT PROFILE MODAL
    ===================================================== */

    showEditProfileModal() {
        const user = this.getUser();


        UI.openModal({
            title: "Edit Profil",

            subtitle:
                "Perbarui informasi akun Aldispayment.",

            body: `
                <form
                    id="editProfileForm"
                    class="profile-edit-form"
                >

                    <div class="profile-edit-field">

                        <label for="editProfileName">
                            Nama Lengkap
                        </label>

                        <input
                            id="editProfileName"
                            type="text"
                            value="${Utils.escapeHTML(user.name)}"
                            maxlength="60"
                            autocomplete="name"
                        >

                        <small
                            id="editProfileNameError"
                            class="field-error hidden"
                        ></small>

                    </div>


                    <div class="profile-edit-field">

                        <label for="editProfileNim">
                            NIM
                        </label>

                        <input
                            id="editProfileNim"
                            type="text"
                            inputmode="numeric"
                            value="${Utils.escapeHTML(user.nim)}"
                            maxlength="20"
                            autocomplete="off"
                        >

                        <small
                            id="editProfileNimError"
                            class="field-error hidden"
                        ></small>

                    </div>


                    <div class="profile-edit-field">

                        <label for="editProfileRole">
                            Peran Akun
                        </label>

                        <select id="editProfileRole">

                            <option
                                value="Mahasiswa"
                                ${
                                    user.role === "Mahasiswa"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Mahasiswa
                            </option>

                            <option
                                value="Dosen"
                                ${
                                    user.role === "Dosen"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Dosen
                            </option>

                            <option
                                value="Administrator"
                                ${
                                    user.role === "Administrator"
                                        ? "selected"
                                        : ""
                                }
                            >
                                Administrator
                            </option>

                        </select>

                    </div>

                </form>
            `,

            footer: `
                <button
                    type="button"
                    id="cancelEditProfileButton"
                    class="secondary-action-button"
                >
                    Batal
                </button>

                <button
                    type="submit"
                    form="editProfileForm"
                    class="primary-action-button"
                >
                    <i class="fa-solid fa-floppy-disk"></i>
                    Simpan Perubahan
                </button>
            `
        });


        document
            .getElementById(
                "cancelEditProfileButton"
            )
            .addEventListener(
                "click",
                () => {
                    UI.closeModal();
                }
            );


        document
            .getElementById(
                "editProfileForm"
            )
            .addEventListener(
                "submit",
                (event) => {
                    event.preventDefault();

                    this.handleSaveProfile();
                }
            );
    },


    /* =====================================================
       SAVE PROFILE
    ===================================================== */

    handleSaveProfile() {
        const nameInput =
            document.getElementById(
                "editProfileName"
            );

        const nimInput =
            document.getElementById(
                "editProfileNim"
            );

        const roleInput =
            document.getElementById(
                "editProfileRole"
            );

        const nameError =
            document.getElementById(
                "editProfileNameError"
            );

        const nimError =
            document.getElementById(
                "editProfileNimError"
            );


        const name =
            nameInput.value.trim();

        const nim =
            nimInput.value
                .replace(/\D/g, "")
                .trim();

        const role =
            roleInput.value;


        UI.clearFieldError(
            nameInput,
            nameError
        );

        UI.clearFieldError(
            nimInput,
            nimError
        );


        let isValid = true;


        if (name.length < 3) {
            UI.showFieldError(
                nameInput,
                nameError,
                "Nama minimal 3 karakter."
            );

            isValid = false;
        }


        if (nim.length < 5) {
            UI.showFieldError(
                nimInput,
                nimError,
                "NIM minimal 5 digit."
            );

            isValid = false;
        }


        if (!isValid) {
            return;
        }


        const updatedUser = {
            name,
            nim,
            role
        };


        this.saveUser(updatedUser);

refreshApplicationUI();


        UI.closeModal();


        UI.showToast(
            "Profil berhasil diperbarui.",
            "success"
        );
    },


    /* =====================================================
       THEME
    ===================================================== */

    isDarkMode() {
        return (
            document.documentElement
                .classList.contains("dark")
            || document.body
                .classList.contains("dark")
        );
    },


    renderThemeState() {
        const isDark =
            this.isDarkMode();

        this.themeToggleButton.classList.toggle(
            "active",
            isDark
        );

        this.themeToggleButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );
    },


    toggleTheme() {
        /*
         * Menggunakan tombol theme aplikasi utama
         * agar logika tema tetap memiliki satu sumber.
         */

        const mainThemeButton =
            document.getElementById(
                "themeToggleButton"
            );


        if (mainThemeButton) {
            mainThemeButton.click();

            window.setTimeout(() => {
                this.renderThemeState();
            }, 0);

            return;
        }


        /*
         * Fallback jika tombol tema utama
         * tidak tersedia.
         */

        const nextTheme =
            this.isDarkMode()
                ? "light"
                : "dark";


        StorageService.set(
            StorageService.keys.theme,
            nextTheme
        );


        document.documentElement
            .classList.toggle(
                "dark",
                nextTheme === "dark"
            );

        document.body
            .classList.toggle(
                "dark",
                nextTheme === "dark"
            );


        this.renderThemeState();
    },


    /* =====================================================
       RESET CONFIRMATION
    ===================================================== */

    showResetConfirmation() {
        UI.openModal({
            title: "Reset Data Aplikasi",

            subtitle:
                "Tindakan ini akan menghapus data simulasi.",

            body: `
                <div class="profile-reset-confirmation">

                    <div class="profile-reset-warning-icon">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                    </div>


                    <h3>
                        Reset seluruh data Aldispayment?
                    </h3>


                    <p>
                        Saldo, transaksi, reward point,
                        pembayaran tagihan, pembayaran SPP,
                        dan profil pengguna akan dikembalikan
                        ke kondisi awal aplikasi.
                    </p>


                    <div class="profile-reset-warning-box">

                        <i class="fa-solid fa-circle-info"></i>

                        <span>
                            Tindakan ini tidak dapat dibatalkan
                            setelah proses reset dijalankan.
                        </span>

                    </div>

                </div>
            `,

            footer: `
                <button
                    type="button"
                    id="cancelResetApplicationButton"
                    class="secondary-action-button"
                >
                    Batal
                </button>

                <button
                    type="button"
                    id="confirmResetApplicationButton"
                    class="profile-danger-button"
                >
                    <i class="fa-solid fa-trash-can"></i>
                    Ya, Reset Data
                </button>
            `
        });


        document
            .getElementById(
                "cancelResetApplicationButton"
            )
            .addEventListener(
                "click",
                () => {
                    UI.closeModal();
                }
            );


        document
            .getElementById(
                "confirmResetApplicationButton"
            )
            .addEventListener(
                "click",
                () => {
                    this.handleResetApplication();
                }
            );
    },


    /* =====================================================
       RESET APPLICATION
    ===================================================== */

    handleResetApplication() {
        UI.closeModal();


        UI.showLoading(
            "Mereset Data",
            "Mengembalikan data aplikasi ke kondisi awal."
        );


        window.setTimeout(() => {
            try {
                /*
                 * Hanya hapus key milik Aldispayment.
                 * Jangan memakai localStorage.clear().
                 */

                Object.values(
                    StorageService.keys
                ).forEach((key) => {
                    StorageService.remove(key);
                });


                StorageService.initialize();


                refreshApplicationUI();


                if (
                    typeof BillsModule !== "undefined"
                    && typeof BillsModule.resetForm
                        === "function"
                ) {
                    BillsModule.resetForm();
                }


                if (
                    typeof SPPModule !== "undefined"
                    && typeof SPPModule.resetForm
                        === "function"
                ) {
                    SPPModule.resetForm();
                }


                if (
                    typeof TopupModule !== "undefined"
                    && typeof TopupModule
                        .resetAfterSuccessfulPayment
                        === "function"
                ) {
                    TopupModule
                        .resetAfterSuccessfulPayment();
                }


                this.render();


                UI.hideLoading();


                UI.showToast(
                    "Data aplikasi berhasil direset.",
                    "success"
                );

            } catch (error) {
                console.error(
                    "Gagal mereset data aplikasi:",
                    error
                );


                UI.hideLoading();


                UI.showToast(
                    "Data aplikasi gagal direset.",
                    "error"
                );
            }
        }, 1000);
    },


    /* =====================================================
       VIEW
    ===================================================== */

    showView() {
        this.render();
    }
};