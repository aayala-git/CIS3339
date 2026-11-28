import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api, track } from '../api';

export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([]);
  const loading = ref(false);
  const error = ref('');
  const state = { loading, error };

  async function fetchCourses() {
    const r = await track(state, () => api('/courses'));
    if (r.ok) courses.value = r.data;
    return r.ok;
  }
  async function addCourse(course) {
    const r = await track(state, () => api('/courses', { method: 'POST', body: course }));
    if (r.ok) await fetchCourses();
    return r.ok;
  }
  async function removeCourse(id) {
    const r = await track(state, () => api(`/courses/${id}`, { method: 'DELETE' }));
    if (r.ok) await fetchCourses();
    return r.ok;
  }
  return { courses, loading, error, fetchCourses, addCourse, removeCourse };
});
