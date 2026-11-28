<script setup>
import { reactive } from 'vue';

defineProps({ busy: Boolean });
const emit = defineEmits(['submit']);

const blank = () => ({ name: '', studentId: '', phone: '', zip: '' });
const form = reactive(blank());

function reset() { Object.assign(form, blank()); }
defineExpose({ reset });
</script>

<template>
  <form class="form" @submit.prevent="emit('submit', { ...form })">
    <div class="field">
      <label for="s-name">Name</label>
      <input id="s-name" v-model="form.name" required autocomplete="off" />
    </div>
    <div class="field">
      <label for="s-id">Student ID</label>
      <input id="s-id" v-model="form.studentId" required inputmode="numeric" autocomplete="off" />
    </div>
    <div class="field">
      <label for="s-phone">Phone</label>
      <input id="s-phone" v-model="form.phone" type="tel" required placeholder="555-1234" />
    </div>
    <div class="field">
      <label for="s-zip">ZIP code</label>
      <input id="s-zip" v-model="form.zip" required pattern="\d{5}(-\d{4})?" title="5-digit ZIP code" inputmode="numeric" />
    </div>
    <button type="submit" :disabled="busy">Add student</button>
  </form>
</template>
