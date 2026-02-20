<template>
  <textarea
    class="square-textarea"
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    placeholder="Введите ссылку или вставьте текст"
  />
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
}

defineProps<Props>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.square-textarea {
  background: $button-background-color;
  border: $button-border-width solid $button-border-color;
  border-radius: $j-frame-border-radius;
  width: 330px;
  height: 275px;
  padding: 20px;
  font-family: $interface-font;
  font-size: $base-font-size;
  color: $base-text-color;
  outline: none;
  resize: none;
  box-sizing: border-box;

  &::placeholder {
    color: #999;
    font-family: $interface-font;
    font-size: $base-font-size;
  }

  &:focus {
    border-color: darken($button-border-color, 20%);
  }
}
</style>
