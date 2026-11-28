import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api, track } from '../api';

export const useStudentsStore = defineStore('students', () => {
  const students = ref([]);
  const query = ref('');
  const loading = ref(false);
  const error = ref('');
  const state = { loading, error };

  async function fetchStudents(search = query.value) {
    query.value = search;
    const r = await track(state, () => api(`/students?search=${encodeURIComponent(search)}`));
    if (r.ok) students.value = r.data;
    return r.ok;
  }
  async function addStudent(student) {
    const r = await track(state, () => api('/students', { method: 'POST', body: student }));
    if (r.ok) await fetchStudents();
    return r.ok;
  }
  async function removeStudent(id) {
    const r = await track(state, () => api(`/students/${id}`, { method: 'DELETE' }));
    if (r.ok) await fetchStudents();
    return r.ok;
  }
  return { students, query, loading, error, fetchStudents, addStudent, removeStudent };
});
