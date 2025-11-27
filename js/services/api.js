// js/services/api.js
const apiService = {
    // Data dummy sesuai JSON kamu
    _data: {
        "upbjjList": ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        "kategoriList": ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        "pengirimanList": [
            { "kode": "REG", "nama": "Reguler (3-5 hari)" },
            { "kode": "EXP", "nama": "Ekspres (1-2 hari)" }
        ],
        "paket": [
            { "kode": "PAKET-UT-001", "nama": "PAKET IPS Dasar", "isi": ["EKMA4116", "EKMA4115"], "harga": 120000 },
            { "kode": "PAKET-UT-002", "nama": "PAKET IPA Dasar", "isi": ["BIOL4201", "FISIP4001"], "harga": 140000 }
        ],
        "stok": [
            { "kode": "EKMA4116", "judul": "Pengantar Manajemen", "kategori": "MK Wajib", "upbjj": "Jakarta", "lokasiRak": "R1-A3", "harga": 65000, "qty": 28, "safety": 20, "catatanHTML": "<em>Edisi 2024</em>" },
            { "kode": "BIOL4201", "judul": "Biologi Umum", "kategori": "Praktikum", "upbjj": "Surabaya", "lokasiRak": "R3-B2", "harga": 80000, "qty": 5, "safety": 10, "catatanHTML": "Butuh <u>pendingin</u>" },
            { "kode": "FISIP4001", "judul": "Sosiologi", "kategori": "MK Pilihan", "upbjj": "Makassar", "lokasiRak": "R2-C1", "harga": 55000, "qty": 0, "safety": 8, "catatanHTML": "Stok <b>Kosong</b>" }
        ],
        "tracking": {
            "DO2025-0001": {
                "nim": "857123456", "nama": "Budi Santoso", "status": "Dalam Perjalanan", "ekspedisi": "JNE Reguler",
                "tanggalKirim": "25 Agustus 2025", "paket": "PAKET-UT-001", "total": 120000,
                "perjalanan": [{ "waktu": "2025-08-25 10:00", "keterangan": "Paket diterima di gerai" }]
            }
        }
    },

    // Simulasi ambil data (Promise)
    getAllData() {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Kita clone data agar aman (Deep Copy)
                resolve(JSON.parse(JSON.stringify(this._data)));
            }, 300);
        });
    }
};