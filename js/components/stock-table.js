Vue.component('ba-stock-table', {
    template: '#tpl-stock-table', // Mengacu ke template di HTML
    props: ['items', 'upbjjList', 'kategoriList'], // Terima data dari Parent
    data() {
        return {
            filterUpbjj: '',
            filterKategori: '',
            sortBy: 'judul',
            showLowStock: false
        }
    },
    computed: {
        filteredItems() {
            // Logika filter bertingkat
            let result = this.items;

            if (this.filterUpbjj) {
                result = result.filter(item => item.upbjj === this.filterUpbjj);
            }
            if (this.filterUpbjj && this.filterKategori) {
                result = result.filter(item => item.kategori === this.filterKategori);
            }
            if (this.showLowStock) {
                result = result.filter(item => item.qty < item.safety || item.qty === 0);
            }

            // Logika Sorting
            return result.sort((a, b) => {
                if (this.sortBy === 'judul') return a.judul.localeCompare(b.judul);
                if (this.sortBy === 'qty') return a.qty - b.qty;
                if (this.sortBy === 'harga') return a.harga - b.harga;
            });
        }
    },
    watch: {
        // Requirement 1.33: Reset kategori jika UPBJJ berubah
        filterUpbjj(newVal, oldVal) {
            if (newVal !== oldVal) this.filterKategori = '';
        }
    },
    methods: {
        formatRp(val) {
            return 'Rp ' + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        },
        editItem(item) {
            this.$emit('edit', item); // Kirim sinyal ke Parent untuk buka modal edit
        },
        deleteItem(item) {
            if (confirm(`Yakin hapus ${item.judul}?`)) {
                this.$emit('remove', item.kode); // Kirim sinyal hapus
            }
        }
    }
});