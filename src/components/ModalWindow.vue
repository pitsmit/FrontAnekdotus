<template>
  <div class="modal-overlay" @click="$emit('close')">
    <ModalCard @click.stop>
      <slot></slot>
    </ModalCard>
  </div>
</template>

<script setup lang="ts">
import ModalCard from './ModalCard.vue'

defineEmits(['close'])
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
</style>
