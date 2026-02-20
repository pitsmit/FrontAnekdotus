<template>
  <button class="default-button" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineEmits(['click'])
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.default-button {
  border: $button-border-width solid $button-border-color;
  background-color: $button-background-color;
  padding: $button-padding;
  cursor: pointer;
  border-radius: $button-border-radius;
  color: $base-text-color;
  transition: all 0.2s ease;
  min-width: $button-minimal-width;
  font-family: $interface-font;

  font-size: $base-font-size;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: $button-on-hover-color;
  }
}
</style>
