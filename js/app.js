// js/app.js
const app = new Vue({
    el: '#app',
    data: {
        activeTab: 'stok', // Tab aktif default
        
        // Global State (Data dari API masuk ke sini)
        state: {
            stok: [],
            upbjjList: [],
            kategoriList: [],
            paket: [],
            pengirimanList: [],
            tracking: {}
        },

        // Kontrol Modal
        showStockModal: false,
        showOrderModal: false,
        formMode: 'Tambah', // 'Tambah' atau 'Edit'
        formData: {         // Model untuk form stok
            kode: '', judul: '', upbjj: '', kategori: '', 
            qty: 0, safety: 0, harga: 0, catatanHTML: '' 
        }
    },
    
    // Lifecycle Hook: Dipanggil saat aplikasi dimuat
    created() {
        // Ambil data dari api.js
        apiService.getAllData().then(data => {
            this.state = data;
        });
    },

    methods: {
        // --- Logic Stok ---
        openAddModal() {
            this.formMode = 'Tambah';
            this.formData = { 
                kode: '', 
                judul: '', 
                upbjj: '', 
                lokasiRak: '', // <--- Tambahkan ini juga untuk reset form
                kategori: '', 
                qty: 0, 
                safety: 0, 
                harga: 0, 
                catatanHTML: '' 
            };
            this.showStockModal = true;
        },
        openEditModal(item) {
            this.formMode = 'Edit';
            // Copy object agar tidak reaktif langsung (tunggu tombol simpan)
            this.formData = JSON.parse(JSON.stringify(item));
            this.showStockModal = true;
        },
        saveStock() {
            if (this.formMode === 'Tambah') {
                this.state.stok.push({...this.formData});
            } else {
                // Cari index dan update
                const idx = this.state.stok.findIndex(i => i.kode === this.formData.kode);
                if (idx !== -1) {
                    // Vue.set dibutuhkan untuk mendeteksi perubahan dalam array
                    Vue.set(this.state.stok, idx, {...this.formData});
                }
            }
            this.showStockModal = false;
            alert('Data Stok Berhasil Disimpan!');
        },
        handleDeleteStock(kode) {
            this.state.stok = this.state.stok.filter(i => i.kode !== kode);
            alert('Data dihapus.');
        },

        // --- Logic Order / Tracking ---
        handleNewOrder(orderPayload) {
            // orderPayload = { doNumber: 'DO2025-002', data: { ... } }
            // Gunakan Vue.set untuk menambah property baru ke Object Tracking agar reaktif
            Vue.set(this.state.tracking, orderPayload.doNumber, orderPayload.data);
            
            this.showOrderModal = false;
            alert(`Order ${orderPayload.doNumber} berhasil dibuat!`);
            
            // Pindah ke tab tracking agar user melihat hasilnya
            this.activeTab = 'tracking';
        }
    }
});