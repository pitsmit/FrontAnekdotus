<template>
    <ButtonBar>
      <DefaultButton @click="goToLogin">
        Вход
      </DefaultButton>

      <DefaultButton @click="goToRegister">
        Регистрация
      </DefaultButton>
    </ButtonBar>

  <FeedBar>
  </FeedBar>

</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import DefaultButton from '@/components/DefaultButton.vue'
import ButtonBar from "@/components/ButtonBar.vue";
import FeedBar from "@/components/FeedBar.vue";

const router = useRouter()

const goToLogin = () => {
  router.push('/login')
}

const goToRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
</style>
