<template>
  <div class="joke-card">
    <div class="joke-card__content">
      <p class="joke-text">{{ jokeText }}</p>
    </div>

    <div class="joke-card__footer">
      <span class="joke-date">{{ formattedDate }}</span>

      <div class="footer-icons">
        <img
          v-if="hasBadWords"
          src="@/assets/icons/age.png"
          alt="Возрастное ограничение"
          class="icon"
        />

        <div
          v-if="personStore.isUser()"
          class="icon-wrapper"
          @click="toggleFavorite"
        >
          <img
            :src="isInFavourite ? starFilled : starOutline"
            :alt="isInFavourite ? 'Убрать из избранного' : 'Добавить в избранное'"
            class="role-icon"
          />
        </div>

        <div
          v-if="personStore.isAdmin()"
          class="icon-wrapper"
          @click="toggleBasket"
          @mouseenter="basketHovered = true"
          @mouseleave="basketHovered = false"
        >
          <img
            :src="basketHovered ? basketFilled : basket"
            alt="Удалить с сайта"
            class="role-icon"
          />
        </div>

        <div
          v-if="personStore.isAdmin()"
          class="icon-wrapper"
          @click="openEditModal"
          @mouseenter="pencilHovered = true"
          @mouseleave="pencilHovered = false"
        >
          <img
            :src="pencilHovered ? pencilFilled : pencil"
            alt="Редактировать"
            class="role-icon"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import starOutline from '@/assets/icons/star.png'
import starFilled from '@/assets/icons/star_rev.png'

import basket from '@/assets/icons/delete.png'
import basketFilled from '@/assets/icons/delete_rev.png'

import pencil from '@/assets/icons/pencil.png'
import pencilFilled from '@/assets/icons/pencil_rev.png'

import { usePersonStore } from '@/stores/person.store'
import {useAnekdotsStore} from "@/stores/anekdots.store.ts";

const personStore = usePersonStore();
const anekdotsStore = useAnekdotsStore();

interface Props {
  jokeText: string
  date: Date | string
  hasBadWords: boolean
  id: number
}

const props = withDefaults(defineProps<Props>(), {
  date: () => new Date(),
  hasBadWords: false,
})

const emit = defineEmits<{
  'open-edit-modal': [id: number, text: string]
}>()

const openEditModal = () => {
  emit('open-edit-modal', props.id, props.jokeText)
}

const basketHovered = ref(false)
const pencilHovered = ref(false)
const isInFavourite = computed(() => {return anekdotsStore.isFavourite(props.id)})

const toggleFavorite = () => {
  if (isInFavourite.value) {
    anekdotsStore.removeFromFavourites(props.id)
  } else {
    anekdotsStore.addToFavourites(props.id);
  }
}

const toggleBasket = () => {
  anekdotsStore.removeAnekdot(props.id);
}

const formattedDate = computed(() => {
  const date = typeof props.date === 'string'
    ? new Date(props.date)
    : props.date

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.icon-wrapper {
  display: inline-block;
  cursor: pointer;

  &:hover .role-icon {
    transform: scale(1.1);
  }
}

.role-icon {
  width: 2em;
  height: 2em;
  transition: transform 0.2s ease;
}

.icon {
  width: 1.8em;
  height: 1.8em;
  object-fit: contain;
}

.footer-icons {
  display: flex;
  gap: 10px;
  margin-left: auto;
}

.joke-card {
  border: $j-frame-border-width solid $j-frame-border-color;
  border-radius: $j-frame-border-radius;
  flex-direction: column;
  width: $j-frame-width;
  background-color: $button-background-color;

  &__content {
    padding: $j-frame-padding;
    border-bottom: $j-frame-border-width solid $j-frame-border-color;
  }

  &__footer {
    padding: $j-frame-padding;
    display: flex;
    align-items: center;
  }
}

.joke-text {
  margin: 0;
  font-size: $base-font-size;
  color: $base-text-color;
  font-family: $joke-font;
}

.joke-date {
  font-size: $date-font-size;
  color: $date-text-color;
  font-family: $interface-font;
}
</style>
