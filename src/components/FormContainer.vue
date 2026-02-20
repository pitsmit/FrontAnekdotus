<template>
  <div class="form-container">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.form-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  gap: 24px;
}
</style>
