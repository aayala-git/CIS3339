<script setup>
import { onMounted, ref } from 'vue';
import { useStudentsStore } from '../stores/students';
import StudentForm from '../components/StudentForm.vue';
import StudentTable from '../components/StudentTable.vue';
import AlertMessage from '../components/AlertMessage.vue';

const store = useStudentsStore();
const search = ref('');
const notice = ref('');
const formRef = ref(null);

onMounted(() => { search.value = ''; store.fetchStudents(''); });

async function runSearch() {
  notice.value = '';
  await store.fetchStudents(search.value.trim());
}
function clearSearch() { search.value = ''; runSearch(); }

async function onAdd(student) {
  notice.value = '';
  if (await store.addStudent(student)) {
    notice.value = `Added ${student.name}.`;
    formRef.value.reset();
  }
}
async function onRemove(s) {
  if (!confirm(`Delete ${s.name}? Their enrollments will be removed too.`)) return;
  notice.value = '';
  if (await store.removeStudent(s._id)) notice.value = `Deleted ${s.name}.`;
}
</script>

<template>
  <h1>Students</h1>
  <AlertMessage :message="store.error" />
  <AlertMessage type="success" :message="notice" />

  <section aria-labelledby="add-h">
    <h2 id="add-h">Add a student</h2>
    <StudentForm ref="formRef" :busy="store.loading" @submit="onAdd" />
  </section>

  <section aria-labelledby="list-h">
    <h2 id="list-h">Find students</h2>
    <form class="form" role="search" @submit.prevent="runSearch">
      <div class="field wide">
        <label for="search">Search by name or ID</label>
        <input id="search" v-model="search" />
      </div>
      <button type="submit">Search</button>
      <button type="button" class="secondary" @click="clearSearch">Show all</button>
    </form>

    <p v-if="store.loading" class="muted">Loading…</p>
    <p v-else-if="!store.students.length" class="muted">
      {{ store.query ? `No students match “${store.query}”.` : 'No students yet. Add the first one above.' }}
    </p>
    <StudentTable v-else :students="store.students" @remove="onRemove" />
  </section>
</template>
