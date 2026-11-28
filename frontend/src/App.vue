<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <header class="topbar">
    <div class="wrap bar">
      <span class="brand">Student Registry</span>
      <nav aria-label="Main">
        <RouterLink to="/students">Students</RouterLink>
        <RouterLink to="/courses">Courses</RouterLink>
        <RouterLink to="/enrollments">Enrollments</RouterLink>
      </nav>
    </div>
  </header>
  <main class="wrap"><RouterView /></main>
</template>
