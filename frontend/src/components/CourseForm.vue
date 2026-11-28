<script setup>
import { reactive } from 'vue';

defineProps({ busy: Boolean });
const emit = defineEmits(['submit']);

const form = reactive({ courseId: '', name: '' });
function reset() { form.courseId = ''; form.name = ''; }
defineExpose({ reset });
</script>

<template>
  <form class="form" @submit.prevent="emit('submit', { ...form })">
    <div class="field">
      <label for="c-id">Course ID</label>
      <input id="c-id" v-model="form.courseId" required placeholder="CIS 3339" autocomplete="off" />
    </div>
    <div class="field wide">
      <label for="c-name">Course name</label>
      <input id="c-name" v-model="form.name" required autocomplete="off" />
    </div>
    <button type="submit" :disabled="busy">Add course</button>
  </form>
</template>
