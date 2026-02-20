<template>
  <div class="button-bar">
    <div class="button-bar-bg"></div>
    <img class="logo-icon" src="@/assets/images/logo.png" alt="Логотип">
    <div class="button-bar-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.button-bar {
  position: relative;
  height: $button-bar-height;
  width: 1237px;
  margin-left: -8px;
  margin-top: -8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 30px;
  box-sizing: border-box;
}

.button-bar-bg {
  background-color: $button-bar-color;
  height: 100%;
  width: 100%;
  border-radius: 0 0 $button-border-radius $button-border-radius;
  position: absolute;
  z-index: 1;
  top: 0;
  left: 0;
}

.logo-icon {
  position: absolute;
  z-index: 2;
  left: 30px;
  top: 50%;
  transform: translateY(-50%);
  width: 13em;
  height: 20em;
  object-fit: contain;
  max-height: $button-bar-height;
}

.button-bar-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}
</style>
