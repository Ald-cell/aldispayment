"use strict";

/* =========================================================
   ALDISPAYMENT
   FAKE LOGIN SYSTEM
========================================================= */

const AuthSystem = {

    STORAGE_KEY:
        "aldispayment_fake_auth",

    DEMO_USER: {
        id: "USR-DEMO-001",
        name: "Aldiyanra Saputra",
        email: "admin@aldispayment.id",
        password: "admin123",
        role: "Administrator"
    },


    initialize() {
        this.createLoginPage();

        this.initializeLoginEvents();

        this.restoreSession();

        console.log(
            "Fake Login System berhasil diinisialisasi."
        );
    },


    /* =====================================================
       CREATE LOGIN PAGE
    ===================================================== */

    createLoginPage() {
        if (
            document.getElementById(
                "aldispaymentLoginPage"
            )
        ) {
            return;
        }


        const loginPage =
            document.createElement("div");


        loginPage.id =
            "aldispaymentLoginPage";


        loginPage.className = `
            fixed
            inset-0
            z-[99999]
            flex
            min-h-screen
            items-center
            justify-center
            overflow-y-auto
            bg-slate-100
            px-4
            py-8
            dark:bg-slate-950
        `;


        loginPage.innerHTML = `
            <div
                class="
                    w-full
                    max-w-md
                    overflow-hidden
                    rounded-3xl
                    bg-white
                    shadow-2xl
                    dark:bg-slate-900
                "
            >

                <div class="p-8 sm:p-10">

                    <div class="text-center">

                        <div
                            class="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-emerald-600
                                text-2xl
                                text-white
                                shadow-lg
                            "
                        >
                            <i
                                class="
                                    fa-solid
                                    fa-wallet
                                "
                            ></i>
                        </div>


                        <h1
                            class="
                                mt-5
                                text-2xl
                                font-black
                                text-slate-900
                                dark:text-white
                            "
                        >
                            Aldispayment
                        </h1>


                        <p
                            class="
                                mt-2
                                text-sm
                                text-slate-500
                                dark:text-slate-400
                            "
                        >
                            Masuk untuk mengakses akun Anda
                        </p>

                    </div>


                    <form
                        id="aldispaymentLoginForm"
                        class="mt-8 space-y-5"
                    >

                        <div>

                            <label
                                for="loginEmail"
                                class="
                                    mb-2
                                    block
                                    text-sm
                                    font-bold
                                    text-slate-700
                                    dark:text-slate-300
                                "
                            >
                                Email
                            </label>


                            <div class="relative">

                                <i
                                    class="
                                        fa-regular
                                        fa-envelope
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                    "
                                ></i>


                                <input
                                    id="loginEmail"
                                    type="email"
                                    autocomplete="username"
                                    placeholder="Masukkan email"
                                    class="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-200
                                        bg-white
                                        py-3.5
                                        pl-11
                                        pr-4
                                        outline-none
                                        transition
                                        focus:border-emerald-500
                                        focus:ring-4
                                        focus:ring-emerald-500/10
                                        dark:border-slate-700
                                        dark:bg-slate-800
                                        dark:text-white
                                    "
                                >

                            </div>

                        </div>


                        <div>

                            <label
                                for="loginPassword"
                                class="
                                    mb-2
                                    block
                                    text-sm
                                    font-bold
                                    text-slate-700
                                    dark:text-slate-300
                                "
                            >
                                Password
                            </label>


                            <div class="relative">

                                <i
                                    class="
                                        fa-solid
                                        fa-lock
                                        absolute
                                        left-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                    "
                                ></i>


                                <input
                                    id="loginPassword"
                                    type="password"
                                    autocomplete="current-password"
                                    placeholder="Masukkan password"
                                    class="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-200
                                        bg-white
                                        py-3.5
                                        pl-11
                                        pr-12
                                        outline-none
                                        transition
                                        focus:border-emerald-500
                                        focus:ring-4
                                        focus:ring-emerald-500/10
                                        dark:border-slate-700
                                        dark:bg-slate-800
                                        dark:text-white
                                    "
                                >


                                <button
                                    type="button"
                                    id="toggleLoginPasswordButton"
                                    class="
                                        absolute
                                        right-4
                                        top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                        hover:text-emerald-600
                                    "
                                    aria-label="Tampilkan password"
                                >
                                    <i
                                        id="loginPasswordIcon"
                                        class="
                                            fa-regular
                                            fa-eye
                                        "
                                    ></i>
                                </button>

                            </div>

                        </div>


                        <div
                            id="loginErrorMessage"
                            class="
                                hidden
                                rounded-xl
                                border
                                border-red-200
                                bg-red-50
                                px-4
                                py-3
                                text-sm
                                font-semibold
                                text-red-700
                            "
                            role="alert"
                        ></div>


                        <button
                            type="submit"
                            id="loginSubmitButton"
                            class="
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                bg-emerald-600
                                px-5
                                py-3.5
                                font-bold
                                text-white
                                transition
                                hover:bg-emerald-700
                                focus:outline-none
                                focus:ring-4
                                focus:ring-emerald-500/20
                            "
                        >
                            <i class="fa-solid fa-right-to-bracket"></i>

                            <span>
                                Masuk
                            </span>

                        </button>

                    </form>


                    <div
                        class="
                            mt-6
                            rounded-xl
                            bg-slate-50
                            p-4
                            text-center
                            dark:bg-slate-800
                        "
                    >

                        <span
                            class="
                                block
                                text-xs
                                font-bold
                                uppercase
                                tracking-wide
                                text-slate-400
                            "
                        >
                            Akun Demo
                        </span>


                        <p
                            class="
                                mt-2
                                text-sm
                                text-slate-600
                                dark:text-slate-300
                            "
                        >
                            admin@aldispayment.id
                        </p>


                        <p
                            class="
                                mt-1
                                text-sm
                                text-slate-600
                                dark:text-slate-300
                            "
                        >
                            Password: admin123
                        </p>

                    </div>

                </div>

            </div>
        `;


        document.body.appendChild(
            loginPage
        );
    },


    /* =====================================================
       INITIALIZE EVENTS
    ===================================================== */

    initializeLoginEvents() {
        const loginForm =
            document.getElementById(
                "aldispaymentLoginForm"
            );


        const togglePasswordButton =
            document.getElementById(
                "toggleLoginPasswordButton"
            );


        if (loginForm) {
            loginForm.addEventListener(
                "submit",
                (event) => {
                    event.preventDefault();

                    this.handleLogin();
                }
            );
        }


        if (togglePasswordButton) {
            togglePasswordButton.addEventListener(
                "click",
                () => {
                    this.togglePassword();
                }
            );
        }
    },


    /* =====================================================
       LOGIN
    ===================================================== */

    handleLogin() {
        const emailInput =
            document.getElementById(
                "loginEmail"
            );


        const passwordInput =
            document.getElementById(
                "loginPassword"
            );


        const email =
            String(
                emailInput?.value || ""
            )
                .trim()
                .toLowerCase();


        const password =
            String(
                passwordInput?.value || ""
            );


        this.hideError();


        if (!email || !password) {
            this.showError(
                "Email dan password wajib diisi."
            );

            return false;
        }


        if (
            email
                !== this.DEMO_USER.email
                    .toLowerCase()
            ||
            password
                !== this.DEMO_USER.password
        ) {
            this.showError(
                "Email atau password salah."
            );

            return false;
        }


        const session = {
            id:
                this.DEMO_USER.id,

            name:
                this.DEMO_USER.name,

            email:
                this.DEMO_USER.email,

            role:
                this.DEMO_USER.role,

            loggedIn:
                true,

            loginAt:
                new Date().toISOString()
        };


        localStorage.setItem(
            this.STORAGE_KEY,
            JSON.stringify(session)
        );


        this.showApplication();


        if (
            typeof UI !== "undefined"
            && typeof UI.showToast === "function"
        ) {
            UI.showToast(
                `Selamat datang, ${session.name}.`,
                "success"
            );
        }


        console.log(
            "Fake Login: Login berhasil."
        );


        return true;
    },


    /* =====================================================
       SESSION
    ===================================================== */

    getSession() {
        try {
            const session =
                JSON.parse(
                    localStorage.getItem(
                        this.STORAGE_KEY
                    )
                    || "null"
                );


            if (
                !session
                || session.loggedIn !== true
            ) {
                return null;
            }


            return session;

        } catch (error) {
            console.error(
                "Fake Login: Session tidak valid.",
                error
            );


            localStorage.removeItem(
                this.STORAGE_KEY
            );


            return null;
        }
    },


    restoreSession() {
        const session =
            this.getSession();


        if (session) {
            this.showApplication();

            return;
        }


        this.showLogin();
    },


    /* =====================================================
       SHOW LOGIN
    ===================================================== */

    showLogin() {
        const loginPage =
            document.getElementById(
                "aldispaymentLoginPage"
            );


        if (loginPage) {
            loginPage.classList.remove(
                "hidden"
            );
        }


        document.body.classList.add(
            "overflow-hidden"
        );


        window.setTimeout(
            () => {
                document
                    .getElementById(
                        "loginEmail"
                    )
                    ?.focus();
            },
            100
        );
    },


    /* =====================================================
       SHOW APPLICATION
    ===================================================== */

    showApplication() {
        const loginPage =
            document.getElementById(
                "aldispaymentLoginPage"
            );


        if (loginPage) {
            loginPage.classList.add(
                "hidden"
            );
        }


        document.body.classList.remove(
            "overflow-hidden"
        );
    },


    /* =====================================================
       LOGOUT
    ===================================================== */

    logout() {
        localStorage.removeItem(
            this.STORAGE_KEY
        );


        this.clearLoginForm();


        this.showLogin();


        if (
            typeof UI !== "undefined"
            && typeof UI.showToast === "function"
        ) {
            UI.showToast(
                "Anda telah keluar dari aplikasi.",
                "info"
            );
        }


        console.log(
            "Fake Login: Logout berhasil."
        );
    },


    /* =====================================================
       TOGGLE PASSWORD
    ===================================================== */

    togglePassword() {
        const passwordInput =
            document.getElementById(
                "loginPassword"
            );


        const passwordIcon =
            document.getElementById(
                "loginPasswordIcon"
            );


        if (
            !passwordInput
            || !passwordIcon
        ) {
            return;
        }


        const passwordVisible =
            passwordInput.type === "text";


        passwordInput.type =
            passwordVisible
                ? "password"
                : "text";


        passwordIcon.className =
            passwordVisible
                ? "fa-regular fa-eye"
                : "fa-regular fa-eye-slash";
    },


    /* =====================================================
       ERROR
    ===================================================== */

    showError(message) {
        const errorElement =
            document.getElementById(
                "loginErrorMessage"
            );


        if (!errorElement) {
            return;
        }


        errorElement.textContent =
            String(message);


        errorElement.classList.remove(
            "hidden"
        );
    },


    hideError() {
        const errorElement =
            document.getElementById(
                "loginErrorMessage"
            );


        if (!errorElement) {
            return;
        }


        errorElement.textContent = "";


        errorElement.classList.add(
            "hidden"
        );
    },


    clearLoginForm() {
        const loginForm =
            document.getElementById(
                "aldispaymentLoginForm"
            );


        if (loginForm) {
            loginForm.reset();
        }


        this.hideError();
    }
};


/* =========================================================
   GLOBAL LOGOUT FUNCTION
========================================================= */

function logoutApplication() {
    AuthSystem.logout();
}


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {
        AuthSystem.initialize();
    }
);