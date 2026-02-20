<template>
  <ButtonBar>
    <DefaultButton @click="showAddModal = true">
      Добавить анекдот
    </DefaultButton>

    <DefaultButton @click="goOut">
      Выйти
    </DefaultButton>

    <UserName />

  </ButtonBar>

  <ModalWindow v-if="showAddModal" @close="showAddModal = false">
    <FormContainer>
      <TextAreaField
        v-model="anekdotText"
        placeholder="Введите текст анекдота или вставьте ссылку..."
      />

      <div class="modal-actions">
        <DefaultButton @click="handleAdd" class="action-button">
          Загрузить
        </DefaultButton>
        <DefaultButton @click="handleCancel" class="action-button">
          Отмена
        </DefaultButton>
      </div>

      <ErrorBar v-if="hasError" :message="ErrorMessage" />
    </FormContainer>
  </ModalWindow>

  <ModalWindow v-if="isEditModalOpen" @close="closeEditModal">
    <FormContainer>
      <TextAreaField v-model="editingText" :value="editingText"/>

      <div class="modal-actions">
        <DefaultButton
          @click="saveEdit"
          class="action-button"
          :disabled="!editingText || !editingText.trim()"
        >
          Сохранить
        </DefaultButton>
        <DefaultButton @click="closeEditModal" class="action-button">
          Отмена
        </DefaultButton>
      </div>
    </FormContainer>
  </ModalWindow>

  <FeedBar @open-edit-modal="handleOpenEditModal" />
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import DefaultButton from '@/components/DefaultButton.vue'
import ButtonBar from "@/components/ButtonBar.vue"
import FeedBar from "@/components/FeedBar.vue"
import { usePersonStore } from '@/stores/person.store'
import { ref } from 'vue'
import ModalWindow from "@/components/ModalWindow.vue"
import FormContainer from "@/components/FormContainer.vue"
import TextAreaField from "@/components/TextAreaField.vue"
import { AnekdotCollection, useAnekdotsStore } from "@/stores/anekdots.store.ts"
import UserName from "@/components/UserName.vue";
import ErrorBar from "@/components/ErrorBar.vue";

const showAddModal = ref(false)
const anekdotText = ref('')

const isEditModalOpen = ref(false)
const editingId = ref<number | null>(null)
const editingText = ref('')
const hasError = ref(false)
const ErrorMessage = ref('')

const personStore = usePersonStore()
const anekdotsStore = useAnekdotsStore()
const router = useRouter()

const handleOpenEditModal = (id: number, text: string) => {
  editingId.value = id
  editingText.value = text || ''
  isEditModalOpen.value = true
}

const saveEdit = () => {
  if (editingId.value !== null && editingText.value && editingText.value.trim()) {
    anekdotsStore.editAnekdot(editingId.value, editingText.value.trim())
    closeEditModal()
  }
}

const closeEditModal = () => {
  isEditModalOpen.value = false
  editingId.value = null
  editingText.value = ''
}

const handleAdd = async () => {
  hasError.value = false;
  if (anekdotText.value.trim()) {
    const res = await anekdotsStore.addAnekdot(anekdotText.value, AnekdotCollection.FEED)
    if (typeof res === 'string') {
      ErrorMessage.value = res;
      hasError.value = true;
      return;
    }
    anekdotText.value = ''
    showAddModal.value = false
  }
}

const handleCancel = () => {
  anekdotText.value = ''
  showAddModal.value = false
  hasError.value = false;
}

const goOut = () => {
  personStore.logout()
  router.push('/')
}
</script>

<style scoped>
.modal-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 20px;
}

.action-button {
  min-width: 120px;
}

.action-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
