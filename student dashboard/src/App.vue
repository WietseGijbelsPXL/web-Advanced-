<script setup>
import { useRoute, RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <h1>Studenten Dashboard</h1>
    <p>De huidige pagina: {{ useRoute().name }}</p>
    <nav>
        <RouterLink to="/">
          Home
        </RouterLink>
        <RouterLink to="/vakken">
          Vakken
        </RouterLink>
        <RouterLink to="/evenementen">
          Evenementen
        </RouterLink>
    </nav>
  </header>
  <RouterView />
</template>

<style scoped>
*{
  background-color: #eef2f7;
  font-family: Arial, sans-serif;
}
</style>
