<template>
  <div class="error-message" v-if="message">
    {{ message }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  message?: string
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import '@/styles/variables';

.error-message {
  background-color: $error-background-color;
  border: $button-border-width solid $error-border-color;
  border-radius: $button-border-radius;
  color: $base-text-color;
  padding: 12px 16px;
  margin: 8px 0;
  font-family: $interface-font;
  font-size: $base-font-size;
  line-height: 1.4;
  max-width: 400px;
}
</style>
