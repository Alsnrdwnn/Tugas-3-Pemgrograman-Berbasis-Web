Vue.component('status-badge', {
    props: ['qty', 'safety'],
    template: `
        <span :class="badgeClass" style="padding: 5px 10px; border-radius: 15px; font-weight: bold; font-size: 0.8em;">
            {{ badgeText }}
        </span>
    `,
    computed: {
        badgeClass() {
            if (this.qty === 0) return 'status-kosong'; // Class dari CSS kamu
            if (this.qty < this.safety) return 'status-menipis';
            return 'status-aman';
        },
        badgeText() {
            if (this.qty === 0) return '⛔ Kosong';
            if (this.qty < this.safety) return '⚠️ Menipis';
            return '✅ Aman';
        }
    }
});