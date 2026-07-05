"use strict";

/* =========================================================
   ALDISPAYMENT
   FORM VALIDATION
========================================================= */

const Validation = {
    isEmpty(value) {
        return String(value).trim() === "";
    },

    isNumeric(value) {
        return /^\d+$/.test(String(value).trim());
    },

    validateBillNumber(category, value) {
    const customerId =
        String(value ?? "")
            .trim();


    const validCategories = [
        "pln",
        "pdam",
        "internet",
        "seminar"
    ];


    if (!validCategories.includes(category)) {
        return {
            valid: false,
            message:
                "Kategori tagihan tidak valid."
        };
    }


    if (customerId === "") {
        return {
            valid: false,
            message:
                "ID pelanggan wajib diisi."
        };
    }


    if (!/^\d{5}$/.test(customerId)) {
        return {
            valid: false,
            message:
                "ID pelanggan harus terdiri dari tepat 5 digit angka."
        };
    }


    return {
        valid: true,
        message: ""
    };
},

    validateNIM(value) {
        const normalizedValue = String(value).trim();

        if (this.isEmpty(normalizedValue)) {
            return {
                valid: false,
                message: "NIM wajib diisi."
            };
        }

        const validFormat =
            /^\d{12}$/.test(normalizedValue);

        return {
            valid: validFormat,
            message: validFormat
                ? ""
                : "NIM harus terdiri dari tepat 12 digit angka."
        };
    },

    validatePhoneNumber(value) {
        const normalizedValue = String(value).trim();

        if (this.isEmpty(normalizedValue)) {
            return {
                valid: false,
                message: "Nomor HP wajib diisi."
            };
        }

        const validFormat =
            /^08\d{8,11}$/.test(normalizedValue);

        if (!validFormat) {
            return {
                valid: false,
                message: "Nomor HP harus 10–13 digit dan diawali 08."
            };
        }

        const provider =
            Utils.getProviderByPhone(normalizedValue);

        if (!provider) {
            return {
                valid: false,
                message: "Prefix nomor HP belum dikenali."
            };
        }

        return {
            valid: true,
            message: "",
            provider
        };
    },

    validateCustomNominal(value) {
        const nominal = Number(value);

        if (!Number.isFinite(nominal)) {
            return {
                valid: false,
                message: "Nominal harus berupa angka."
            };
        }

        if (nominal < 10000) {
            return {
                valid: false,
                message: "Nominal minimal Rp10.000."
            };
        }

        if (nominal > 1000000) {
            return {
                valid: false,
                message: "Nominal maksimal Rp1.000.000."
            };
        }

        return {
            valid: true,
            message: ""
        };
    },

    validatePaymentMethod(value) {
        const validMethod =
            PAYMENT_METHODS.some((method) => {
                return method.id === value;
            });

        return {
            valid: validMethod,
            message: validMethod
                ? ""
                : "Silakan pilih metode pembayaran terlebih dahulu."
        };
    }
};