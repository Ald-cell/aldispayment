"use strict";

/* =========================================================
   ALDISPAYMENT
   UTILITY FUNCTIONS
========================================================= */

const Utils = {
    formatRupiah(value) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0
        }).format(Number(value) || 0);
    },

    formatDate(dateValue) {
        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "-";
        }

        return new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(date);
    },

    formatLongDate(dateValue = new Date()) {
        const date = new Date(dateValue);

        return new Intl.DateTimeFormat("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(date);
    },

    delay(milliseconds = 1000) {
        return new Promise((resolve) => {
            setTimeout(resolve, milliseconds);
        });
    },

    generateRandomDigits(length = 10) {
        let result = "";

        for (let index = 0; index < length; index += 1) {
            result += Math.floor(Math.random() * 10);
        }

        return result;
    },

    generateTransactionId() {
        const timestamp = Date.now().toString().slice(-10);
        const randomNumber = this.generateRandomDigits(4);

        return `TRX-${timestamp}-${randomNumber}`;
    },

    generateVirtualAccount(bank = "BCA") {
        const bankPrefixes = {
            BCA: "8801",
            BNI: "8802",
            Mandiri: "8803",
            BRI: "8804"
        };

        const prefix = bankPrefixes[bank] || "8899";

        return `${prefix}${this.generateRandomDigits(12)}`;
    },

    generatePaymentCode() {
        return `PAY${this.generateRandomDigits(12)}`;
    },

    calculateAdminFee(paymentMethod) {
        const fees = {
            "virtual-account": 2500,
            qris: 1000,
            teller: 5000
        };

        return fees[paymentMethod] || 0;
    },

    getProviderByPhone(phoneNumber) {
        const normalizedPhone = String(phoneNumber).trim();

        const provider = PHONE_PROVIDERS.find((providerItem) => {
            return providerItem.prefixes.some((prefix) => {
                return normalizedPhone.startsWith(prefix);
            });
        });

        return provider ? provider.name : null;
    },

    createTransaction({
        service,
        category,
        customerNumber,
        customerName,
        description,
        amount,
        adminFee = 0,
        total,
        paymentMethod,
        status = "success",
        metadata = {}
    }) {
        return {
            id: this.generateTransactionId(),
            service,
            category,
            customerNumber,
            customerName,
            description,
            amount: Number(amount),
            adminFee: Number(adminFee),
            total: Number(total),
            paymentMethod,
            status,
            createdAt: new Date().toISOString(),
            metadata
        };
    },

    copyText(text) {
        if (!navigator.clipboard) {
            return Promise.reject(
                new Error("Clipboard API tidak tersedia.")
            );
        }

        return navigator.clipboard.writeText(String(text));
    },

    escapeHTML(value) {
        const element = document.createElement("div");

        element.textContent = String(value ?? "");

        return element.innerHTML;
    }
};