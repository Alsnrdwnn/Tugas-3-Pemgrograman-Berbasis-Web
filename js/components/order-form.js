Vue.component('order-form', {
    template: '#tpl-order-form',
    props: ['paketList', 'ekspedisiList', 'existingTracking'],
    data() {
        return {
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                tanggalKirim: ''
            }
        }
    },
    computed: {
        // Otomatis generate nomor DO: DO2025-XXXX
        generatedDO() {
            const year = new Date().getFullYear();
            const count = Object.keys(this.existingTracking).length + 1;
            const seq = String(count).padStart(4, '0');
            return `DO${year}-${seq}`;
        },
        selectedPaketDetail() {
            return this.paketList.find(p => p.kode === this.form.paketKode);
        },
        totalHarga() {
            return this.selectedPaketDetail ? this.selectedPaketDetail.harga : 0;
        }
    },
    methods: {
        submitOrder() {
            // Validasi sederhana
            if(!this.form.nim || !this.form.nama || !this.form.paketKode) {
                alert('Mohon lengkapi data!');
                return;
            }

            // Siapkan objek data baru
            const newOrder = {
                doNumber: this.generatedDO, // Key
                data: {
                    nim: this.form.nim,
                    nama: this.form.nama,
                    status: "Diproses",
                    ekspedisi: this.form.ekspedisi,
                    tanggalKirim: this.formatDate(this.form.tanggalKirim),
                    paket: this.form.paketKode,
                    total: this.totalHarga,
                    perjalanan: [{
                        waktu: new Date().toLocaleString('id-ID'),
                        keterangan: "DO Dibuat - Menunggu Kurir"
                    }]
                }
            };

            this.$emit('submit-order', newOrder); // Kirim ke parent
            
            // Reset form
            this.form = { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '' };
        },
        formatDate(dateString) {
            if(!dateString) return '-';
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('id-ID', options);
        }
    }
});