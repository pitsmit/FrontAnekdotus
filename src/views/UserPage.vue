<template>
  <ButtonBar>
    <DefaultButton @click="toggleCollection">
      {{ anekdotStore.activeCollection === AnekdotCollection.FEED ? 'Избранное' : 'Лента' }}
    </DefaultButton>

    <DefaultButton @click="goOut">
      Выйти
    </DefaultButton>

    <UserName />
  </ButtonBar>

  <FeedBar />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import DefaultButton from '@/components/DefaultButton.vue'
import ButtonBar from "@/components/ButtonBar.vue"
import FeedBar from "@/components/FeedBar.vue"
import { usePersonStore } from '@/stores/person.store'
import { useAnekdotsStore, AnekdotCollection } from "@/stores/anekdots.store"
import UserName from "@/components/UserName.vue";

const personStore = usePersonStore()
const anekdotStore = useAnekdotsStore()
const router = useRouter()

const toggleCollection = () => {
  anekdotStore.activeCollection =
    anekdotStore.activeCollection === AnekdotCollection.FEED
      ? AnekdotCollection.FAVOURITES
      : AnekdotCollection.FEED
}

const goOut = () => {
  personStore.logout()
  router.push('/')
}
</script>
