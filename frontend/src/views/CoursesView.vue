<script setup>
import { onMounted, ref } from 'vue';
import { useCoursesStore } from '../stores/courses';
import CourseForm from '../components/CourseForm.vue';
import AlertMessage from '../components/AlertMessage.vue';

const store = useCoursesStore();
const notice = ref('');
const formRef = ref(null);

onMounted(() => store.fetchCourses());

async function onAdd(course) {
  notice.value = '';
  if (await store.addCourse(course)) {
    notice.value = `Added ${course.courseId}.`;
    formRef.value.reset();
  }
}
async function onRemove(c) {
  if (!confirm(`Delete ${c.courseId}? Its enrollments will be removed too.`)) return;
  notice.value = '';
  if (await store.removeCourse(c._id)) notice.value = `Deleted ${c.courseId}.`;
}
</script>

<template>
  <h1>Courses</h1>
  <AlertMessage :message="store.error" />
  <AlertMessage type="success" :message="notice" />

  <section aria-labelledby="add-h">
    <h2 id="add-h">Add a course</h2>
    <CourseForm ref="formRef" :busy="store.loading" @submit="onAdd" />
  </section>

  <section aria-labelledby="list-h">
    <h2 id="list-h">All courses</h2>
    <p v-if="store.loading" class="muted">Loading…</p>
    <p v-else-if="!store.courses.length" class="muted">No courses yet. Add the first one above.</p>
    <div v-else class="table-scroll">
      <table>
        <caption class="sr-only">Courses</caption>
        <thead><tr><th scope="col">Course ID</th><th scope="col">Name</th><th scope="col">Action</th></tr></thead>
        <tbody>
          <tr v-for="c in store.courses" :key="c._id">
            <td>{{ c.courseId }}</td><td>{{ c.name }}</td>
            <td><button type="button" class="danger" :aria-label="`Delete ${c.courseId}`" @click="onRemove(c)">Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
