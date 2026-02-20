<template>
  <div class="modal-card">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.modal-card {
  background-color: $button-background-color;
  border: $button-border-width solid $button-border-color;
  border-radius: $button-border-radius;

  width: 718px;
  height: 450px;
  box-sizing: border-box;

  position: fixed;
  top: 60%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;

  display: flex;
  flex-direction: column;
}
</style>
