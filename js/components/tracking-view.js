Vue.component('tracking-view', {
    template: '#tpl-tracking-view',
    props: ['trackingData'],
    data() {
        return {
            searchQuery: ''
        }
    },
    computed: {
        // Filter pencarian DO
        resultList() {
            if (!this.searchQuery) return this.trackingData;
            
            const query = this.searchQuery.toLowerCase();
            const filtered = {};

            Object.keys(this.trackingData).forEach(key => {
                const item = this.trackingData[key];
                // Cari berdasarkan No DO (key), NIM, atau Nama
                if (key.toLowerCase().includes(query) || 
                    item.nim.includes(query) || 
                    item.nama.toLowerCase().includes(query)) {
                    filtered[key] = item;
                }
            });
            return filtered;
        }
    }
});