<script setup>
defineProps({ students: { type: Array, required: true } });
const emit = defineEmits(['remove']);
</script>

<template>
  <div class="table-scroll">
    <table>
      <caption class="sr-only">Students</caption>
      <thead>
        <tr><th scope="col">Name</th><th scope="col">ID</th><th scope="col">Phone</th><th scope="col">ZIP</th><th scope="col">Action</th></tr>
      </thead>
      <tbody>
        <tr v-for="s in students" :key="s._id">
          <td>{{ s.name }}</td><td>{{ s.studentId }}</td><td>{{ s.phone }}</td><td>{{ s.zip }}</td>
          <td><button type="button" class="danger" :aria-label="`Delete ${s.name}`" @click="emit('remove', s)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
