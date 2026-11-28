<script setup>
defineProps({ type: { type: String, default: 'error' }, message: { type: String, default: '' } });
</script>

<template>
  <p v-if="message" :class="['alert', type]" :role="type === 'error' ? 'alert' : 'status'">{{ message }}</p>
</template>
