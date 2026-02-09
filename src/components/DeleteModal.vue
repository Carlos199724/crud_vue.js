<script setup>
const props = defineProps({
  show: Boolean
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <transition name="modal-fade">
    <div
      v-if="show"
      class="modal-backdrop"
      @click.self="emit('cancel')"
    >
      <transition name="modal-scale">
        <div class="modal">
          <button class="close-btn" @click="emit('cancel')">✕</button>

          <div class="icon-container">
            <span class="material-symbols-outlined">
              delete
            </span>
          </div>

          <p class="message">¿Deseas eliminar este usuario?</p>

          <div class="actions">
            <button class="btn cancel" @click="emit('cancel')">
              Cancelar
            </button>
            <button class="btn confirm" @click="emit('confirm')">
              Confirmar
            </button>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(33, 34, 36, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal {
  position: relative;
  background: #ffffff;
  width: 340px;
  padding: 28px 24px 24px;
  border-radius: 14px;
  text-align: center;

  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.25),
    0 10px 20px rgba(0, 0, 0, 0.15);
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  color: #64748b;
  transition: color 0.2s ease;
}

.close-btn:hover {
  color: #ef4444;
}

.icon-container {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: #dc2626;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-container span {
  color: #ffffff;
  font-size: 32px;
}

.message {
  font-size: 16px;
  font-weight: 500;
  color: #334155;
  margin-bottom: 24px;
}

.actions {
  display: flex;
  gap: 12px;
}

.btn {
  flex: 1;
  padding: 10px 0;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn.cancel {
  background: #e5e7eb;
  color: #374151;
}

.btn.cancel:hover {
  background: #d1d5db;
}

.btn.confirm {
  background: #dc2626;
  color: #ffffff;
}

.btn.confirm:hover {
  background: #b91c1c;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all 0.25s ease;
}

.modal-scale-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.modal-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>

