<template>
  <ButtonBar>
    <DefaultButton @click="goBack">
      Лента
    </DefaultButton>
  </ButtonBar>

  <ModalCard>
    <FormContainer>
        <InputField
          v-model="login"
          placeholder="Введите логин"
        />

        <InputField
          v-model="password"
          type="password"
          placeholder="Введите пароль"
        />

        <DefaultButton @click="handleLogin" class="form-button">
          Войти
        </DefaultButton>

        <ErrorBar v-if="hasError" :message="ErrorMessage" />
    </FormContainer>
  </ModalCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import DefaultButton from '@/components/DefaultButton.vue'
import ButtonBar from "@/components/ButtonBar.vue"
import ModalCard from "@/components/ModalCard.vue"
import InputField from "@/components/InputField.vue"
import FormContainer from "@/components/FormContainer.vue";
import { usePersonStore } from '@/stores/person.store'
import {apiClient} from "@/services/api-client.ts";
import {UserRole} from "@/models/UserRole.ts";
import ErrorBar from "@/components/ErrorBar.vue";

const personStore = usePersonStore();

const router = useRouter()

const login = ref('')
const password = ref('')
const hasError = ref(false)
const ErrorMessage = ref('')

const goBack = () => {
  router.back()
}

const handleLogin = async () => {
  const res = await apiClient.login(login.value, password.value);

  if (typeof res === 'string') {
    ErrorMessage.value = res;
    hasError.value = true;
    return;
  }

  if (res.role === UserRole.USER) {
    personStore.setUser(res.name, res.token);
    await router.push('/user');
  }
  else if (res.role === UserRole.ADMIN) {
    personStore.setAdmin(res.name, res.token);
    await router.push('/admin');
  }
}
</script>

<style scoped>
</style>
