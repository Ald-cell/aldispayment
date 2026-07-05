"use strict";

/* =========================================================
   ALDISPAYMENT
   LOCAL STORAGE SERVICE
========================================================= */

const StorageService = {
    keys: {
        theme: "aldispayment-theme",
        balance: "aldispayment-balance",
        transactions: "aldispayment-transactions",
        rewardPoint: "aldispayment-reward-point",
        paidBills: "aldispayment-paid-bills",
        paidSpp: "aldispayment-paid-spp",
        user: "aldispayment-user"
    },

    defaults: {
        balance: 5000000,
        transactions: [],
        rewardPoint: 1250,
        paidBills: [],
        paidSpp: [],
        user: {
            name: "Aldiyanra Saputra",
            nim: "221011450665",
            role: "Mahasiswa"
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("Gagal menyimpan localStorage:", error);
            return false;
        }
    },

    get(key, fallbackValue = null) {
        try {
            const storedValue = localStorage.getItem(key);

            if (storedValue === null) {
                return fallbackValue;
            }

            return JSON.parse(storedValue);
        } catch (error) {
            console.error("Gagal membaca localStorage:", error);
            return fallbackValue;
        }
    },

    isValidNumber(value) {
    return (
        typeof value === "number"
        && Number.isFinite(value)
        && value >= 0
    );
},

isValidArray(value) {
    return Array.isArray(value);
},

repairStorageValue(key, fallbackValue) {
    console.warn(
        `Part 9A: Memperbaiki data localStorage: ${key}`
    );

    this.set(key, fallbackValue);

    return fallbackValue;
},

    remove(key) {
        localStorage.removeItem(key);
    },

    initialize() {
        const initialValues = {
            [this.keys.balance]: this.defaults.balance,
            [this.keys.transactions]: this.defaults.transactions,
            [this.keys.rewardPoint]: this.defaults.rewardPoint,
            [this.keys.paidBills]: this.defaults.paidBills,
            [this.keys.paidSpp]: this.defaults.paidSpp,
            [this.keys.user]: this.defaults.user
        };

        Object.entries(initialValues).forEach(([key, value]) => {
            if (localStorage.getItem(key) === null) {
                this.set(key, value);
            }
        });
    },

    getBalance() {
    const balance =
        this.get(
            this.keys.balance,
            this.defaults.balance
        );

    if (!this.isValidNumber(balance)) {
        return this.repairStorageValue(
            this.keys.balance,
            this.defaults.balance
        );
    }

    return balance;
},

    setBalance(balance) {
        return this.set(
            this.keys.balance,
            Number(balance)
        );
    },

    getTransactions() {
    const transactions =
        this.get(
            this.keys.transactions,
            this.defaults.transactions
        );

    if (!this.isValidArray(transactions)) {
        return this.repairStorageValue(
            this.keys.transactions,
            []
        );
    }

    return transactions;
},

    saveTransactions(transactions) {
        return this.set(
            this.keys.transactions,
            transactions
        );
    },

    addTransaction(transaction) {
    if (
        typeof validateTransactionData === "function"
        && !validateTransactionData(transaction)
    ) {
        console.error(
            "Part 9B: Transaksi ditolak karena data tidak valid.",
            transaction
        );

        return false;
    }


    const transactions =
        this.getTransactions();


    const transactionExists =
        transactions.some(
            (storedTransaction) => {
                return (
                    String(storedTransaction.id)
                    === String(transaction.id)
                );
            }
        );


    if (transactionExists) {
        console.warn(
            `Part 9B: Transaksi duplikat ditolak: ${transaction.id}`
        );

        return false;
    }


    transactions.push(transaction);


    const saved =
        this.saveTransactions(
            transactions
        );


    if (!saved) {
        console.error(
            "Part 9B: Gagal menyimpan transaksi."
        );

        return false;
    }


    return transaction;
},

    clearTransactions() {
        return this.saveTransactions([]);
    },

    getRewardPoint() {
    const rewardPoint =
        this.get(
            this.keys.rewardPoint,
            this.defaults.rewardPoint
        );

    if (!this.isValidNumber(rewardPoint)) {
        return this.repairStorageValue(
            this.keys.rewardPoint,
            this.defaults.rewardPoint
        );
    }

    return rewardPoint;
},

    setRewardPoint(point) {
        return this.set(
            this.keys.rewardPoint,
            Number(point)
        );
    },

    getPaidBills() {
    const paidBills =
        this.get(
            this.keys.paidBills,
            []
        );

    if (!this.isValidArray(paidBills)) {
        return this.repairStorageValue(
            this.keys.paidBills,
            []
        );
    }

    return paidBills;
},

    markBillAsPaid(category, customerId) {
    const paidBills =
        this.getPaidBills();


    const billKey =
        `${category}:${customerId}`;


    if (!paidBills.includes(billKey)) {
        paidBills.push(billKey);

        this.set(
            this.keys.paidBills,
            paidBills
        );
    }
},


unmarkBillAsPaid(category, customerId) {
    const paidBills =
        this.getPaidBills();

    const billKey =
        `${category}:${customerId}`;

    const updatedPaidBills =
        paidBills.filter(
            (storedBillKey) => {
                return (
                    storedBillKey
                    !== billKey
                );
            }
        );

    return this.set(
        this.keys.paidBills,
        updatedPaidBills
    );
},


resetPaidBills() {
    return this.set(
        this.keys.paidBills,
        []
    );
},


isBillPaid(category, customerId) {
    return this
        .getPaidBills()
        .includes(
            `${category}:${customerId}`
        );
},

    getPaidSpp() {
    const paidSpp =
        this.get(
            this.keys.paidSpp,
            []
        );

    if (!this.isValidArray(paidSpp)) {
        return this.repairStorageValue(
            this.keys.paidSpp,
            []
        );
    }

    return paidSpp;
},

    markSppAsPaid(nim, installmentIds) {
        const paidSpp = this.getPaidSpp();

        installmentIds.forEach((installmentId) => {
            const paymentKey = `${nim}:${installmentId}`;

            if (!paidSpp.includes(paymentKey)) {
                paidSpp.push(paymentKey);
            }
        });

        this.set(this.keys.paidSpp, paidSpp);
    },

    isSppPaid(nim, installmentId) {
        return this
            .getPaidSpp()
            .includes(`${nim}:${installmentId}`);
    }
};