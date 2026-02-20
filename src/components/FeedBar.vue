<template>
  <div class="feed-bar">
    <div class="anekdots-container">
      <JokeCard
        v-for="anekdot in displayedAnekdots"
        :key="anekdot.id"
        :id="anekdot.id"
        :joke-text="anekdot.text"
        :date="anekdot.lastModifiedDate"
        :has-bad-words="anekdot.hasBadWords"
        class="feed-item"
        @open-edit-modal="handleOpenEditModal"
      />
    </div>

    <div class="load-more-wrapper">
      <DefaultButton @click="handleLoadMoreData">
        Показать ещё
      </DefaultButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAnekdotsStore } from '@/stores/anekdots.store'
import JokeCard from "@/components/JokeCard.vue"
import DefaultButton from "@/components/DefaultButton.vue"

const emit = defineEmits<{
  'open-edit-modal': [id: number, text: string]
}>()

const handleOpenEditModal = (id: number, text: string) => {
  emit('open-edit-modal', id, text)
}

interface Props {
  limit?: number
}

const props = withDefaults(defineProps<Props>(), {
  limit: 0,
})

const anekdotsStore = useAnekdotsStore()

const handleLoadMoreData = () => {
  anekdotsStore.loadMoreData()
}

const displayedAnekdots = computed(() => {
  let anekdots = [...anekdotsStore.getAllAnekdots]

  if (props.limit > 0) {
    anekdots = anekdots.slice(0, props.limit)
  }

  return anekdots
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.feed-bar {
  background-color: $feed-bar-color;
  border-top-left-radius: $button-border-radius;
  border-top-right-radius: $button-border-radius;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 800px;
  height: 73vh;
  padding: 30px;
  box-sizing: border-box;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 3px;
    transition: background 0.3s;
  }

  &:hover {
    &::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.3);

      &:hover {
        background: rgba(0, 0, 0, 0.5);
      }
    }
  }

  scrollbar-width: thin;
  scrollbar-color: transparent transparent;

  &:hover {
    scrollbar-color: rgba(0, 0, 0, 0.3) transparent;
  }
}

.anekdots-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
}

.feed-item {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

.load-more-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  width: 100%;
}
</style>
