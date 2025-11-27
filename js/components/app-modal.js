Vue.component('app-modal', {
    props: ['isOpen', 'title'],
    template: `
        <div class="modal" :class="{active: isOpen}">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>{{ title }}</h2>
                    <span class="close" @click="$emit('close')">&times;</span>
                </div>
                <slot></slot>
            </div>
        </div>
    `
});