import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', {
  state: () => ({
    users: [],
    loading: false
  }),

  actions: {
    async fetchUsers() {
      this.loading = true
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await res.json()
        this.users = data

        console.log('JSON inicial desde API:')
        console.log(JSON.stringify(this.users, null, 2))
      } catch (error) {
        console.error('Error al obtener usuarios:', error)
      } finally {
        this.loading = false
      }
    },

    addUser(user) {
      const newId = this.users.length
        ? Math.max(...this.users.map(u => u.id)) + 1
        : 1

      const newUser = {
        ...user,
        id: newId
      }

      this.users.push(newUser)

      console.log('JSON después de agregar usuario:')
      console.log(JSON.stringify(this.users, null, 2))
    },

    updateUser(updatedUser) {
      const index = this.users.findIndex(u => u.id === updatedUser.id)
      if (index !== -1) {
        this.users[index] = updatedUser

        console.log('JSON después de editar usuario:')
        console.log(JSON.stringify(this.users, null, 2))
      }
    },

    deleteUser(id) {
      this.users = this.users.filter(u => u.id !== id)

      console.log('JSON después de eliminar usuario:')
      console.log(JSON.stringify(this.users, null, 2))
    }
  }
})
