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

      <InputField
        v-model="displayname"
        placeholder="Введите имя"
      />

      <div>
        <input
          type="checkbox"
          id="adminRole"
          name="adminRole"
          v-model="isAdmin"
        />
        <label for="adminRole" class="asAdmin">Как администратор</label>
      </div>

      <DefaultButton @click="handleLogin" class="form-button">
        Зарегистрироваться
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
const displayname = ref('')
const isAdmin = ref(false)
const hasError = ref(false)
const ErrorMessage = ref('')

const goBack = () => {
  router.back()
}

const handleLogin = async () => {
  const role = isAdmin.value ? 1 : 0
  const res = await apiClient.register(login.value, password.value, displayname.value, role);
  if (typeof res === 'string') {
    ErrorMessage.value = res;
    hasError.value = true;
    return;
  }
  if (res.role === UserRole.USER) {
    personStore.setUser(res.login, res.token);
    await router.push('/user');
  }
  else if (res.role === UserRole.ADMIN) {
    personStore.setAdmin(res.login, res.token);
    await router.push('/admin');
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables';

.asAdmin {
  font-family: $interface-font;
  font-size: $base-font-size;
}
</style>
