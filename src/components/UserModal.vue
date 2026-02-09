<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <transition name="modal-fade">
    <div v-if="show" class="modal-backdrop" @click.self="emit('close')">
      <transition name="modal-scale">
        <div class="modal">
          <button class="close-btn" @click="emit('close')">✖</button>
          <slot />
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
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal {
  background: #ffffff;
  width: 420px;
  padding: 24px;
  border-radius: 12px;

  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.25),
    0 8px 16px rgba(0, 0, 0, 0.15);

  position: relative;
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;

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

