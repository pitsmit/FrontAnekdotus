<template>
    <input
      class="text-input"
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :disabled="disabled"
      :maxlength="maxLength"
    />
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
  type?: string
  placeholder?: string
  disabled?: boolean
  maxLength?: number
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  maxLength: undefined
})

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.text-input {
  background-color: $button-background-color;
  border: $button-border-width solid $button-border-color;
  border-radius: $j-frame-border-radius;

  padding: $j-frame-padding;

  font-family: $interface-font;
  font-size: $base-font-size;
  color: $base-text-color;
  outline: none;

  &::placeholder {
    color: $date-text-color;
    font-family: $interface-font;
  }
}
</style>
