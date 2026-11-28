import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api, track } from '../api';

export const useEnrollmentsStore = defineStore('enrollments', () => {
  const roster = ref([]);
  const loading = ref(false);
  const error = ref('');
  const state = { loading, error };

  async function fetchRoster(courseId) {
    if (!courseId) { roster.value = []; return true; }
    const r = await track(state, () => api(`/enrollments?course=${courseId}`));
    if (r.ok) roster.value = r.data;
    return r.ok;
  }
  async function enroll(studentId, courseId) {
    const r = await track(state, () => api('/enrollments', { method: 'POST', body: { studentId, courseId } }));
    return r.ok;
  }
  async function unenroll(id, courseId) {
    const r = await track(state, () => api(`/enrollments/${id}`, { method: 'DELETE' }));
    if (r.ok) await fetchRoster(courseId);
    return r.ok;
  }
  return { roster, loading, error, fetchRoster, enroll, unenroll };
});
