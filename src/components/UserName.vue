<template>
  <div class="user-name">
    <img
      :src="man"
      alt="Морда"
      class="role-icon"
    />
    <span class="name-text">{{ personStore.getName() }}</span>
  </div>
</template>

<script setup lang="ts">
import { usePersonStore } from '@/stores/person.store'
import man from "@/assets/icons/man.png";

const personStore = usePersonStore()
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.user-name {
  position: absolute;
  z-index: 2;
  left: 650px;
  top: 20px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: $interface-font;
  font-size: $base-font-size;
  color: $base-text-color;
}

.role-icon {
  width: 2em;
  height: 2em;
  object-fit: contain;
}

.name-text {
  line-height: 1;
}
</style>
