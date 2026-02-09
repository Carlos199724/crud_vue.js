<script setup>
import { reactive, watch } from 'vue'
import { useUserStore } from '@/stores/userStore'

const props = defineProps({
  user: {
    type: Object,
    default: null
  }
})

/* 🔔 Ahora emitimos más eventos */
const emit = defineEmits(['close', 'created', 'updated'])

const userStore = useUserStore()

const form = reactive({
  id: null,
  name: '',
  username: '',
  email: '',
  phone: ''
})

/* Cargar datos al editar o limpiar al crear */
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      Object.assign(form, newUser)
    } else {
      Object.assign(form, {
        id: null,
        name: '',
        username: '',
        email: '',
        phone: ''
      })
    }
  },
  { immediate: true }
)

const save = () => {
  if (!form.email.includes('@')) {
    alert('Correo inválido')
    return
  }

  if (form.id) {
    userStore.updateUser({ ...form })
    emit('updated') // ✅ avisa que se actualizó
  } else {
    userStore.addUser({ ...form })
    emit('created') // ✅ avisa que se creó
  }

  emit('close')
}
</script>

<template>
  <form class="form" @submit.prevent="save">
    <h3 class="title">
      {{ form.id ? 'Editar Usuario' : 'Nuevo Usuario' }}
    </h3>

    <div class="field">
      <label>Nombre</label>
      <input v-model="form.name" type="text" required />
    </div>

    <div class="field">
      <label>Usuario</label>
      <input v-model="form.username" type="text" required />
    </div>

    <div class="field">
      <label>Email</label>
      <input v-model="form.email" type="email" required />
    </div>

    <div class="field">
      <label>Teléfono</label>
      <input v-model="form.phone" type="text" required />
    </div>

    <div class="actions">
      <button type="button" class="btn cancel" @click="emit('close')">
        Cancelar
      </button>
      <button type="submit" class="btn primary">
        {{ form.id ? 'Actualizar' : 'Guardar' }}
      </button>
    </div>
  </form>
</template>


<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.title {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  text-align: center;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field label {
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
}

.field input {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  transition: border 0.2s, box-shadow 0.2s;
}

.field input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 1px #2563eb33;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 12px;
}

.btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border: none;
}

.btn.primary {
  background-color: #2563eb;
  color: #fff;
}

.btn.primary:hover {
  background-color: #1d4ed8;
}

.btn.cancel {
  background-color: #e5e7eb;
  color: #374151;
}

.btn.cancel:hover {
  background-color: #d1d5db;
}
</style>
