<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const emit = defineEmits(['edit', 'delete', 'add'])

onMounted(() => {
  userStore.fetchUsers()
})
</script>

<template>
  <div class="table-container">
    <div class="table-header">
      <h3>Lista de Usuarios</h3>
      <button class="btn btn-add" @click="emit('add')">
        <span class="material-symbols-outlined">
          add_circle
        </span> Agregar
      </button>
    </div>

    <div v-if="userStore.loading" class="loading">
      Cargando usuarios...
    </div>

    <table v-else class="styled-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Usuario</th>
          <th>Email</th>
          <th>Teléfono</th>
          <th class="actions">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in userStore.users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td class="actions">
            <button class="btn btn-edit" @click="emit('edit', user)">
              <span class="material-symbols-outlined">
                edit_note
              </span>Editar
            </button>
            <button class="btn btn-delete" @click="emit('delete', user)">
              <span class="material-symbols-outlined">
                delete
              </span>Eliminar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-container {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.table-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #3a3a3a;
}

.loading {
  padding: 20px;
  text-align: center;
  color: #6b7280;
  font-size: 14px;
}

.styled-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.styled-table thead {
  background-color: #f3f4f6;
}

.styled-table thead th {
  text-align: left;
  padding: 12px;
  color: #6b7280;
  font-weight: 600;
  border-bottom: 1px solid #e5e7eb;
}

.styled-table tbody tr {
  transition: background 0.2s ease;
}

.styled-table tbody tr:hover {
  background-color: #f9fafb;
}

.styled-table td {
  padding: 12px;
  border-bottom: 1px solid #f1f1f1;
  color: #374151;
}

.actions {
  text-align: center;
  white-space: nowrap;
}
.styled-table thead th.actions {
  text-align: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px; /* espacio entre icono y texto */
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}


.btn-add {
  background-color: #2563eb;
  color: #fff;
  margin-right: 6px;
}

.btn-add:hover {
  background-color: #1d4ed8;
}

.btn-edit {
  background-color: #16a34a;
  color: #fff;
  margin-right: 6px;
}

.btn-edit:hover {
  background-color: #15803d;
}

.btn-delete {
  background-color: #dc2626;
  color: #fff;
}

.btn-delete:hover {
  background-color: #b91c1c;
}

/* Responsive*/
/* tablet*/
@media (max-width: 1024px) {
  .table-container {
    padding: 16px;
  }

  .styled-table th,
  .styled-table td {
    padding: 10px;
    font-size: 13px;
  }

  .btn {
    padding: 6px 10px;
    font-size: 12px;
  }
}

/* Móvil*/
@media (max-width: 768px) {
  .table-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .styled-table {
    border: 0;
  }

  .styled-table thead {
    display: none;
  }

  .styled-table tbody tr {
    display: block;
    margin-bottom: 14px;
    border-radius: 10px;
    background: #ffffff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    padding: 12px;
  }

  .styled-table td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid #f1f1f1;
    font-size: 13px;
  }

  .styled-table td:last-child {
    border-bottom: none;
  }
  .styled-table td::before {
    content: attr(data-label);
    font-weight: 600;
    color: #6b7280;
  }

  .actions {
    justify-content: flex-end;
    gap: 8px;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}

</style>
