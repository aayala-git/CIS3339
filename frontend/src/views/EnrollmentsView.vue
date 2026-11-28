<script setup>
import { onMounted, ref, watch } from 'vue';
import { useStudentsStore } from '../stores/students';
import { useCoursesStore } from '../stores/courses';
import { useEnrollmentsStore } from '../stores/enrollments';
import AlertMessage from '../components/AlertMessage.vue';

const students = useStudentsStore();
const courses = useCoursesStore();
const enrollments = useEnrollmentsStore();

const studentId = ref('');
const courseId = ref('');
const rosterCourse = ref('');
const notice = ref('');

onMounted(() => {
  students.fetchStudents('');
  courses.fetchCourses();
});

watch(rosterCourse, (id) => enrollments.fetchRoster(id));

async function onEnroll() {
  notice.value = '';
  if (await enrollments.enroll(studentId.value, courseId.value)) {
    notice.value = 'Enrollment saved.';
    if (rosterCourse.value === courseId.value) enrollments.fetchRoster(courseId.value);
    studentId.value = '';
    courseId.value = '';
  }
}
async function onUnenroll(e) {
  notice.value = '';
  if (await enrollments.unenroll(e._id, rosterCourse.value)) notice.value = `Removed ${e.student.name} from ${e.course.courseId}.`;
}
</script>

<template>
  <h1>Enrollments</h1>
  <AlertMessage :message="enrollments.error || students.error || courses.error" />
  <AlertMessage type="success" :message="notice" />

  <section aria-labelledby="enroll-h">
    <h2 id="enroll-h">Enroll a student</h2>
    <p v-if="!students.students.length || !courses.courses.length" class="muted">
      You need at least one student and one course before you can enroll anyone.
    </p>
    <form class="form" @submit.prevent="onEnroll">
      <div class="field">
        <label for="e-student">Student</label>
        <select id="e-student" v-model="studentId" required>
          <option value="" disabled>Select a student</option>
          <option v-for="s in students.students" :key="s._id" :value="s._id">{{ s.name }} ({{ s.studentId }})</option>
        </select>
      </div>
      <div class="field">
        <label for="e-course">Course</label>
        <select id="e-course" v-model="courseId" required>
          <option value="" disabled>Select a course</option>
          <option v-for="c in courses.courses" :key="c._id" :value="c._id">{{ c.courseId }} – {{ c.name }}</option>
        </select>
      </div>
      <button type="submit" :disabled="enrollments.loading">Enroll student</button>
    </form>
  </section>

  <section aria-labelledby="roster-h">
    <h2 id="roster-h">Course roster</h2>
    <div class="form">
      <div class="field">
        <label for="r-course">Course</label>
        <select id="r-course" v-model="rosterCourse">
          <option value="">Select a course</option>
          <option v-for="c in courses.courses" :key="c._id" :value="c._id">{{ c.courseId }} – {{ c.name }}</option>
        </select>
      </div>
    </div>
    <p v-if="!rosterCourse" class="muted">Pick a course to see who is enrolled.</p>
    <p v-else-if="enrollments.loading" class="muted">Loading…</p>
    <p v-else-if="!enrollments.roster.length" class="muted">No students are enrolled in this course yet.</p>
    <div v-else class="table-scroll">
      <table>
        <caption class="sr-only">Enrolled students</caption>
        <thead><tr><th scope="col">Name</th><th scope="col">ID</th><th scope="col">Action</th></tr></thead>
        <tbody>
          <tr v-for="e in enrollments.roster" :key="e._id">
            <td>{{ e.student.name }}</td><td>{{ e.student.studentId }}</td>
            <td><button type="button" class="danger" :aria-label="`Remove ${e.student.name} from course`" @click="onUnenroll(e)">Remove</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
