<script setup>
const props = defineProps({
  show: Boolean,
  message: String,
  type: {
    type: String,
    default: 'info'
  }
})
</script>

<template>
  <transition name="fade">
    <div v-if="show" class="notification-wrapper">
      <div class="notification" :class="type">
        <span class="icon material-symbols-outlined">
          notifications_active
        </span>
        <span class="text">
          {{ message }}
        </span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.notification-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999;
}

.notification {
  min-width: 260px;
  max-width: 360px;
  padding: 12px 18px;
  border-radius: 10px;

  display: inline-flex;
  align-items: center;
  gap: 10px;

  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
}

.icon {
  font-size: 20px;
  color: #fff;
}

.text {
  white-space: nowrap;
}

.notification.info {
  background: #2563eb;
  color: #fff;
}

.notification.success {
  background: #16a34a;
  color: #fff;
}

.notification.error {
  background: #dc2626;
  color: #fff;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
