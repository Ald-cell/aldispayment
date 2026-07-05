"use strict";

/* =========================================================
   ALDISPAYMENT
   DUMMY DATABASE
========================================================= */

const BILL_DATA = {
    pln: {
        "10001": {
            customerId: "10001",
            name: "Budi Santoso",
            address: "Pamulang, Tangerang Selatan",
            period: "Juli 2026",
            amount: 245000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10002": {
            customerId: "10002",
            name: "Siti Rahmawati",
            address: "Serpong, Tangerang Selatan",
            period: "Juli 2026",
            amount: 315000,
            penalty: 15000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10003": {
            customerId: "10003",
            name: "Ahmad Fauzi",
            address: "Ciputat, Tangerang Selatan",
            period: "Juli 2026",
            amount: 450000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10004": {
            customerId: "10004",
            name: "Dewi Anggraini",
            address: "Pondok Aren, Tangerang Selatan",
            period: "Juli 2026",
            amount: 175000,
            penalty: 10000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10005": {
            customerId: "10005",
            name: "Rizky Pratama",
            address: "Setu, Tangerang Selatan",
            period: "Juli 2026",
            amount: 620000,
            penalty: 25000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10006": {
            customerId: "10006",
            name: "Nadia Putri",
            address: "Pamulang, Tangerang Selatan",
            period: "Juli 2026",
            amount: 195000,
            penalty: 5000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10007": {
            customerId: "10007",
            name: "Fajar Hidayat",
            address: "Serpong, Tangerang Selatan",
            period: "Juli 2026",
            amount: 350000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10008": {
            customerId: "10008",
            name: "Maya Sari",
            address: "Ciputat Timur, Tangerang Selatan",
            period: "Juli 2026",
            amount: 245000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10009": {
            customerId: "10009",
            name: "Dimas Saputra",
            address: "Pondok Aren, Tangerang Selatan",
            period: "Juli 2026",
            amount: 390000,
            penalty: 15000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "10010": {
            customerId: "10010",
            name: "Rina Oktaviani",
            address: "Serpong Utara, Tangerang Selatan",
            period: "Juli 2026",
            amount: 215000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        }
    },


    pdam: {
        "20001": {
            customerId: "20001",
            name: "Andi Wijaya",
            address: "Serpong Utara, Tangerang Selatan",
            period: "Juli 2026",
            amount: 98000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20002": {
            customerId: "20002",
            name: "Maya Putri",
            address: "Ciputat Timur, Tangerang Selatan",
            period: "Juli 2026",
            amount: 145000,
            penalty: 5000,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20003": {
            customerId: "20003",
            name: "Fajar Hidayat",
            address: "Pamulang, Tangerang Selatan",
            period: "Juli 2026",
            amount: 210000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20004": {
            customerId: "20004",
            name: "Ayu Lestari",
            address: "Serpong, Tangerang Selatan",
            period: "Juli 2026",
            amount: 125000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20005": {
            customerId: "20005",
            name: "Yoga Pratama",
            address: "Setu, Tangerang Selatan",
            period: "Juli 2026",
            amount: 165000,
            penalty: 10000,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20006": {
            customerId: "20006",
            name: "Intan Permata",
            address: "Pamulang, Tangerang Selatan",
            period: "Juli 2026",
            amount: 75000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20007": {
            customerId: "20007",
            name: "Bayu Saputra",
            address: "Ciputat, Tangerang Selatan",
            period: "Juli 2026",
            amount: 130000,
            penalty: 5000,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20008": {
            customerId: "20008",
            name: "Nisa Ramadhani",
            address: "Pondok Aren, Tangerang Selatan",
            period: "Juli 2026",
            amount: 90000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20009": {
            customerId: "20009",
            name: "Arif Setiawan",
            address: "Serpong, Tangerang Selatan",
            period: "Juli 2026",
            amount: 155000,
            penalty: 0,
            dueDate: "2026-07-25",
            status: "unpaid"
        },

        "20010": {
            customerId: "20010",
            name: "Wulan Sari",
            address: "Ciputat Timur, Tangerang Selatan",
            period: "Juli 2026",
            amount: 105000,
            penalty: 5000,
            dueDate: "2026-07-25",
            status: "unpaid"
        }
    },


    internet: {
        "30001": {
            customerId: "30001",
            name: "Nadia Permata",
            address: "BSD City, Tangerang Selatan",
            period: "Juli 2026",
            provider: "IndiHome",
            amount: 375000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30002": {
            customerId: "30002",
            name: "Dimas Saputra",
            address: "Bintaro, Tangerang Selatan",
            period: "Juli 2026",
            provider: "MyRepublic",
            amount: 425000,
            penalty: 20000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30003": {
            customerId: "30003",
            name: "Putri Maharani",
            address: "Alam Sutera, Tangerang Selatan",
            period: "Juli 2026",
            provider: "Biznet",
            amount: 550000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30004": {
            customerId: "30004",
            name: "Ilham Maulana",
            address: "Pamulang, Tangerang Selatan",
            period: "Juli 2026",
            provider: "First Media",
            amount: 475000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30005": {
            customerId: "30005",
            name: "Citra Lestari",
            address: "Serpong, Tangerang Selatan",
            period: "Juli 2026",
            provider: "CBN Fiber",
            amount: 325000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30006": {
            customerId: "30006",
            name: "Reza Firmansyah",
            address: "Ciputat, Tangerang Selatan",
            period: "Juli 2026",
            provider: "IndiHome",
            amount: 395000,
            penalty: 10000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30007": {
            customerId: "30007",
            name: "Anisa Putri",
            address: "Pondok Aren, Tangerang Selatan",
            period: "Juli 2026",
            provider: "Biznet",
            amount: 450000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30008": {
            customerId: "30008",
            name: "Doni Saputra",
            address: "Setu, Tangerang Selatan",
            period: "Juli 2026",
            provider: "MyRepublic",
            amount: 365000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30009": {
            customerId: "30009",
            name: "Bella Maharani",
            address: "Serpong Utara, Tangerang Selatan",
            period: "Juli 2026",
            provider: "First Media",
            amount: 525000,
            penalty: 15000,
            dueDate: "2026-07-20",
            status: "unpaid"
        },

        "30010": {
            customerId: "30010",
            name: "Farhan Akbar",
            address: "Ciputat Timur, Tangerang Selatan",
            period: "Juli 2026",
            provider: "CBN Fiber",
            amount: 340000,
            penalty: 0,
            dueDate: "2026-07-20",
            status: "unpaid"
        }
    },


    seminar: {
        "40001": {
            customerId: "40001",
            name: "Raka Mahendra",
            address: "Universitas Teknologi Nusantara",
            period: "Seminar Nasional Teknologi 2026",
            amount: 150000,
            penalty: 0,
            dueDate: "2026-08-01",
            status: "unpaid"
        },

        "40002": {
            customerId: "40002",
            name: "Nabila Zahra",
            address: "Universitas Teknologi Nusantara",
            period: "Workshop Frontend Development 2026",
            amount: 200000,
            penalty: 0,
            dueDate: "2026-08-10",
            status: "unpaid"
        },

        "40003": {
            customerId: "40003",
            name: "Yoga Prasetyo",
            address: "Universitas Teknologi Nusantara",
            period: "Seminar Artificial Intelligence 2026",
            amount: 275000,
            penalty: 25000,
            dueDate: "2026-08-15",
            status: "unpaid"
        },

        "40004": {
            customerId: "40004",
            name: "Dinda Amelia",
            address: "Universitas Teknologi Nusantara",
            period: "Workshop Web Development 2026",
            amount: 175000,
            penalty: 0,
            dueDate: "2026-08-20",
            status: "unpaid"
        },

        "40005": {
            customerId: "40005",
            name: "Hendra Wijaya",
            address: "Universitas Teknologi Nusantara",
            period: "Seminar Cyber Security 2026",
            amount: 300000,
            penalty: 0,
            dueDate: "2026-08-25",
            status: "unpaid"
        },

        "40006": {
            customerId: "40006",
            name: "Vina Oktaviani",
            address: "Universitas Teknologi Nusantara",
            period: "Workshop Data Science 2026",
            amount: 225000,
            penalty: 0,
            dueDate: "2026-08-28",
            status: "unpaid"
        },

        "40007": {
            customerId: "40007",
            name: "Galih Saputra",
            address: "Universitas Teknologi Nusantara",
            period: "Seminar Cloud Computing 2026",
            amount: 275000,
            penalty: 0,
            dueDate: "2026-09-01",
            status: "unpaid"
        },

        "40008": {
            customerId: "40008",
            name: "Nabila Putri",
            address: "Universitas Teknologi Nusantara",
            period: "Workshop Mobile Development 2026",
            amount: 185000,
            penalty: 0,
            dueDate: "2026-09-05",
            status: "unpaid"
        },

        "40009": {
            customerId: "40009",
            name: "Kevin Maulana",
            address: "Universitas Teknologi Nusantara",
            period: "Seminar Software Engineering 2026",
            amount: 325000,
            penalty: 0,
            dueDate: "2026-09-10",
            status: "unpaid"
        },

        "40010": {
            customerId: "40010",
            name: "Salsa Maharani",
            address: "Universitas Teknologi Nusantara",
            period: "Workshop Digital Marketing 2026",
            amount: 195000,
            penalty: 0,
            dueDate: "2026-09-15",
            status: "unpaid"
        }
    }
};


/* =========================================================
   SPP DATABASE
========================================================= */

const SPP_DATA = {
    "221011450665": {
        student: {
            nim: "221011450665",
            name: "Aldiyanra Saputra",
            program: "Teknik Informatika",
            semester: "20252"
        },

        installments: [
            {
                id: "SPP-001",
                billCode: "986248962486438",
                description: "Registrasi Semester 20252",
                amount: 500000,
                status: "paid"
            },
            {
                id: "SPP-002",
                billCode: "986248962486439",
                description: "SPP Cicilan ke-1",
                amount: 1500000,
                status: "paid"
            },
            {
                id: "SPP-003",
                billCode: "986248962486440",
                description: "SPP Cicilan ke-2",
                amount: 1500000,
                status: "unpaid"
            },
            {
                id: "SPP-004",
                billCode: "986248962486441",
                description: "Tagihan UTS",
                amount: 750000,
                status: "unpaid"
            },
            {
                id: "SPP-005",
                billCode: "986248962486442",
                description: "SPP Cicilan ke-3",
                amount: 1500000,
                status: "unpaid"
            },
            {
                id: "SPP-006",
                billCode: "986248962486443",
                description: "Praktikum Semester",
                amount: 650000,
                status: "unpaid"
            },
            {
                id: "SPP-007",
                billCode: "986248962486444",
                description: "SPP Cicilan ke-4",
                amount: 1500000,
                status: "unpaid"
            },
            {
                id: "SPP-008",
                billCode: "986248962486445",
                description: "Tagihan UAS",
                amount: 750000,
                status: "unpaid"
            }
        ]
    },



    "221011450666": {
        student: {
            nim: "221011450666",
            name: "Rina Amelia",
            program: "Sistem Informasi",
            semester: "20252"
        },

        installments: [
            { id: "SPP-101", billCode: "886248962486431", description: "Registrasi Semester 20252", amount: 500000, status: "paid" },
            { id: "SPP-102", billCode: "886248962486432", description: "SPP Cicilan ke-1", amount: 1400000, status: "paid" },
            { id: "SPP-103", billCode: "886248962486433", description: "SPP Cicilan ke-2", amount: 1400000, status: "unpaid" },
            { id: "SPP-104", billCode: "886248962486434", description: "Tagihan UTS", amount: 700000, status: "unpaid" },
            { id: "SPP-105", billCode: "886248962486435", description: "SPP Cicilan ke-3", amount: 1400000, status: "unpaid" },
            { id: "SPP-106", billCode: "886248962486436", description: "Praktikum Semester", amount: 600000, status: "unpaid" },
            { id: "SPP-107", billCode: "886248962486437", description: "SPP Cicilan ke-4", amount: 1400000, status: "unpaid" },
            { id: "SPP-108", billCode: "886248962486438", description: "Tagihan UAS", amount: 700000, status: "unpaid" }
        ]
    },

    "221011450667": {
        student: {
            nim: "221011450667",
            name: "Fikri Ramadhan",
            program: "Teknik Informatika",
            semester: "20252"
        },

        installments: [
            { id: "SPP-201", billCode: "786248962486431", description: "Registrasi Semester 20252", amount: 500000, status: "paid" },
            { id: "SPP-202", billCode: "786248962486432", description: "SPP Cicilan ke-1", amount: 1600000, status: "unpaid" },
            { id: "SPP-203", billCode: "786248962486433", description: "SPP Cicilan ke-2", amount: 1600000, status: "unpaid" },
            { id: "SPP-204", billCode: "786248962486434", description: "Tagihan UTS", amount: 800000, status: "unpaid" },
            { id: "SPP-205", billCode: "786248962486435", description: "SPP Cicilan ke-3", amount: 1600000, status: "unpaid" },
            { id: "SPP-206", billCode: "786248962486436", description: "Praktikum Semester", amount: 700000, status: "unpaid" },
            { id: "SPP-207", billCode: "786248962486437", description: "SPP Cicilan ke-4", amount: 1600000, status: "unpaid" },
            { id: "SPP-208", billCode: "786248962486438", description: "Tagihan UAS", amount: 800000, status: "unpaid" }
        ]
    }
};

/* =========================================================
   PART 5B
   TOPUP PROVIDER DATABASE
========================================================= */

const TOPUP_PROVIDER_DATA = {
    telkomsel: {
        name: "Telkomsel",
        shortName: "Telkomsel",

        prefixes: [
            "0811",
            "0812",
            "0813",
            "0821",
            "0822",
            "0823",
            "0851",
            "0852",
            "0853"
        ],

        pulsaProducts: [
            {
                id: "TSEL-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "TSEL-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "TSEL-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "TSEL-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "TSEL-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "TSEL-DATA-01",
                name: "Internet 5 GB",
                quota: "5 GB",
                validity: "7 Hari",
                price: 25000
            },
            {
                id: "TSEL-DATA-02",
                name: "Internet 12 GB",
                quota: "12 GB",
                validity: "30 Hari",
                price: 55000
            },
            {
                id: "TSEL-DATA-03",
                name: "Internet 25 GB",
                quota: "25 GB",
                validity: "30 Hari",
                price: 90000
            }
        ]
    },


    xl: {
        name: "XL Axiata",
        shortName: "XL",

        prefixes: [
            "0817",
            "0818",
            "0819",
            "0859",
            "0877",
            "0878"
        ],

        pulsaProducts: [
            {
                id: "XL-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "XL-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "XL-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "XL-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "XL-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "XL-DATA-01",
                name: "Xtra Combo 6 GB",
                quota: "6 GB",
                validity: "30 Hari",
                price: 35000
            },
            {
                id: "XL-DATA-02",
                name: "Xtra Combo 15 GB",
                quota: "15 GB",
                validity: "30 Hari",
                price: 65000
            },
            {
                id: "XL-DATA-03",
                name: "Xtra Combo 30 GB",
                quota: "30 GB",
                validity: "30 Hari",
                price: 110000
            }
        ]
    },


    indosat: {
        name: "Indosat",
        shortName: "IM3",

        prefixes: [
            "0814",
            "0815",
            "0816",
            "0855",
            "0856",
            "0857",
            "0858"
        ],

        pulsaProducts: [
            {
                id: "IM3-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "IM3-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "IM3-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "IM3-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "IM3-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "IM3-DATA-01",
                name: "Freedom Internet 7 GB",
                quota: "7 GB",
                validity: "30 Hari",
                price: 30000
            },
            {
                id: "IM3-DATA-02",
                name: "Freedom Internet 15 GB",
                quota: "15 GB",
                validity: "30 Hari",
                price: 55000
            },
            {
                id: "IM3-DATA-03",
                name: "Freedom Internet 30 GB",
                quota: "30 GB",
                validity: "30 Hari",
                price: 95000
            }
        ]
    },


    tri: {
        name: "Tri (3)",
        shortName: "Tri",

        prefixes: [
            "0895",
            "0896",
            "0897",
            "0898",
            "0899"
        ],

        pulsaProducts: [
            {
                id: "TRI-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "TRI-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "TRI-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "TRI-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "TRI-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "TRI-DATA-01",
                name: "AlwaysOn 6 GB",
                quota: "6 GB",
                validity: "30 Hari",
                price: 25000
            },
            {
                id: "TRI-DATA-02",
                name: "Happy 15 GB",
                quota: "15 GB",
                validity: "30 Hari",
                price: 50000
            },
            {
                id: "TRI-DATA-03",
                name: "Happy 35 GB",
                quota: "35 GB",
                validity: "30 Hari",
                price: 90000
            }
        ]
    },


    smartfren: {
        name: "Smartfren",
        shortName: "Smartfren",

        prefixes: [
            "0881",
            "0882",
            "0883",
            "0884",
            "0885",
            "0886",
            "0887",
            "0888",
            "0889"
        ],

        pulsaProducts: [
            {
                id: "SF-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "SF-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "SF-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "SF-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "SF-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "SF-DATA-01",
                name: "Kuota 8 GB",
                quota: "8 GB",
                validity: "30 Hari",
                price: 30000
            },
            {
                id: "SF-DATA-02",
                name: "Kuota 20 GB",
                quota: "20 GB",
                validity: "30 Hari",
                price: 60000
            },
            {
                id: "SF-DATA-03",
                name: "Kuota 40 GB",
                quota: "40 GB",
                validity: "30 Hari",
                price: 100000
            }
        ]
    },


    axis: {
        name: "Axis",
        shortName: "Axis",

        prefixes: [
            "0831",
            "0832",
            "0833",
            "0838"
        ],

        pulsaProducts: [
            {
                id: "AXIS-PULSA-10",
                nominal: 10000,
                price: 11000
            },
            {
                id: "AXIS-PULSA-25",
                nominal: 25000,
                price: 26000
            },
            {
                id: "AXIS-PULSA-50",
                nominal: 50000,
                price: 51000
            },
            {
                id: "AXIS-PULSA-100",
                nominal: 100000,
                price: 101000
            },
            {
                id: "AXIS-PULSA-200",
                nominal: 200000,
                price: 201000
            }
        ],

        dataPackages: [
            {
                id: "AXIS-DATA-01",
                name: "Bronet 5 GB",
                quota: "5 GB",
                validity: "30 Hari",
                price: 25000
            },
            {
                id: "AXIS-DATA-02",
                name: "Bronet 12 GB",
                quota: "12 GB",
                validity: "30 Hari",
                price: 50000
            },
            {
                id: "AXIS-DATA-03",
                name: "Bronet 25 GB",
                quota: "25 GB",
                validity: "30 Hari",
                price: 85000
            }
        ]
    }
};


/* =========================================================
   PART 5B
   TOPUP DATA HELPERS
========================================================= */

function detectTopupProvider(phoneNumber) {
    const normalizedPhone =
        String(phoneNumber || "")
            .replace(/\D/g, "");

    if (normalizedPhone.length < 4) {
        return null;
    }

    const providerEntry =
        Object.entries(TOPUP_PROVIDER_DATA)
            .find(([, provider]) => {
                return provider.prefixes.some(
                    (prefix) =>
                        normalizedPhone.startsWith(prefix)
                );
            });

    if (!providerEntry) {
        return null;
    }

    const [providerKey, provider] = providerEntry;

    return {
        key: providerKey,
        ...provider
    };
}


function getTopupProvider(providerKey) {
    return (
        TOPUP_PROVIDER_DATA[providerKey]
        || null
    );
}


function getTopupDataPackages(providerKey) {
    const provider =
        getTopupProvider(providerKey);

    return provider
        ? provider.dataPackages
        : [];
}


function getTopupPulsaProduct(
    providerKey,
    nominal
) {
    const provider =
        getTopupProvider(providerKey);

    if (!provider) {
        return null;
    }

    return (
        provider.pulsaProducts.find(
            (product) =>
                product.nominal === Number(nominal)
        )
        || null
    );
}


console.log(
    "Topup Database Part 5B berhasil dimuat."
);

/* =========================================================
   PHONE PROVIDERS
========================================================= */

const PHONE_PROVIDERS = [
    {
        name: "Telkomsel",
        prefixes: ["0811", "0812", "0813", "0821", "0822", "0852", "0853"]
    },
    {
        name: "Indosat Ooredoo",
        prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"]
    },
    {
        name: "XL Axiata",
        prefixes: ["0817", "0818", "0819", "0859", "0877", "0878"]
    },
    {
        name: "Tri (3)",
        prefixes: ["0895", "0896", "0897", "0898", "0899"]
    },
    {
        name: "Smartfren",
        prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"]
    },
    {
        name: "Axis",
        prefixes: ["0831", "0832", "0833", "0838"]
    }
];


const PULSE_NOMINALS = [
    10000,
    25000,
    50000,
    100000,
    200000
];


const DATA_PACKAGES = {
    "Telkomsel": [
        { id: "TSEL-01", name: "Internet 5 GB / 7 Hari", quota: "5 GB", validity: "7 Hari", price: 25000 },
        { id: "TSEL-02", name: "Internet 15 GB / 30 Hari", quota: "15 GB", validity: "30 Hari", price: 75000 },
        { id: "TSEL-03", name: "Internet 30 GB / 30 Hari", quota: "30 GB", validity: "30 Hari", price: 125000 }
    ],

    "Indosat Ooredoo": [
        { id: "ISAT-01", name: "Freedom 7 GB / 30 Hari", quota: "7 GB", validity: "30 Hari", price: 35000 },
        { id: "ISAT-02", name: "Freedom 20 GB / 30 Hari", quota: "20 GB", validity: "30 Hari", price: 80000 }
    ],

    "XL Axiata": [
        { id: "XL-01", name: "Xtra Combo 10 GB", quota: "10 GB", validity: "30 Hari", price: 55000 },
        { id: "XL-02", name: "Xtra Combo 25 GB", quota: "25 GB", validity: "30 Hari", price: 110000 }
    ],

    "Tri (3)": [
        { id: "TRI-01", name: "AlwaysOn 8 GB", quota: "8 GB", validity: "30 Hari", price: 40000 },
        { id: "TRI-02", name: "AlwaysOn 18 GB", quota: "18 GB", validity: "30 Hari", price: 75000 }
    ],

    "Smartfren": [
        { id: "SF-01", name: "Unlimited Harian 7 Hari", quota: "Unlimited", validity: "7 Hari", price: 30000 },
        { id: "SF-02", name: "Unlimited 30 Hari", quota: "Unlimited", validity: "30 Hari", price: 100000 }
    ],

    "Axis": [
        { id: "AXIS-01", name: "Bronet 8 GB", quota: "8 GB", validity: "30 Hari", price: 45000 },
        { id: "AXIS-02", name: "Bronet 16 GB", quota: "16 GB", validity: "30 Hari", price: 75000 }
    ]
};


/* =========================================================
   PAYMENT METHODS
========================================================= */

const PAYMENT_METHODS = [
    {
        id: "virtual-account",
        name: "Virtual Account",
        description: "Transfer melalui nomor Virtual Account unik."
    },
    {
        id: "qris",
        name: "QRIS",
        description: "Pembayaran menggunakan QR Code simulasi."
    },
    {
        id: "teller",
        name: "Teller / Kasir",
        description: "Bayar menggunakan kode pembayaran simulasi."
    }
];


const BANKS = [
    "BCA",
    "BNI",
    "Mandiri",
    "BRI"
];


const TELLER_LOCATIONS = [
    "Indomaret Cabang Pamulang",
    "Alfamart Cabang Serpong",
    "Kantor Pembayaran Aldispayment BSD",
    "Teller Bank Mitra Aldispayment"
];

