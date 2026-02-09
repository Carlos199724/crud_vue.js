<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/userStore'
import UserTable from '@/components/UserTable.vue'
import UserModal from '@/components/UserModal.vue'
import UserForm from '@/components/UserForm.vue'
import DeleteModal from '@/components/DeleteModal.vue'
import Notification from '@/components/Notification.vue'

const userStore = useUserStore()

const showModal = ref(false)
const showDeleteModal = ref(false)

const selectedUser = ref(null)
const userToDelete = ref(null)

const showNotification = ref(false)
const notificationMessage = ref('')
const notificationType = ref('info')

const triggerNotification = (message, type = 'info') => {
  notificationMessage.value = message
  notificationType.value = type
  showNotification.value = true

  setTimeout(() => {
    showNotification.value = false
  }, 3000)
}

const openCreate = () => {
  selectedUser.value = null
  showModal.value = true
}

const openEdit = (user) => {
  selectedUser.value = user
  showModal.value = true
}

const openDelete = (user) => {
  userToDelete.value = user
  showDeleteModal.value = true
}

const confirmDelete = () => {
  userStore.deleteUser(userToDelete.value.id)

  triggerNotification('Usuario eliminado correctamente', 'error')

  showDeleteModal.value = false
  userToDelete.value = null
}

</script>

<template>
  <UserTable
    @add="openCreate"
    @edit="openEdit"
    @delete="openDelete"
  />
  <Notification
    :show="showNotification"
    :message="notificationMessage"
    :type="notificationType"
  />

  <!-- MODAL CREAR / EDITAR -->
  <UserModal :show="showModal" @close="showModal = false">
    <UserForm
      :user="selectedUser"
      @close="showModal = false"
      @created="triggerNotification('Registro exitoso', 'info')"
      @updated="triggerNotification('Actualización exitosa', 'success')"
    />
  </UserModal>

  <!-- MODAL ELIMINAR -->
  <DeleteModal
    :show="showDeleteModal"
    @confirm="confirmDelete"
    @cancel="showDeleteModal = false"
  />
</template>
