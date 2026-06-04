<script setup>
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

function route(){
    router.push('/')
}
</script>

<template>
  <h2>Aankomende evenementen</h2>
  <ul>
    <li>
      <h3>Web Essentials</h3>
      <p>Credits: 6</p>
      <p>Docent: Prof. De Smet</p>
    </li>
    <li>
      <h3>Web Essentials</h3>
      <p>Credits: 6</p>
      <p>Docent: Prof. De Smet</p>
    </li>
    <li>
      <h3>Web Essentials</h3>
      <p>Credits: 6</p>
      <p>Docent: Prof. De Smet</p>
    </li>
    <li>
      <h3>Web Essentials</h3>
      <p>Credits: 6</p>
      <p>Docent: Prof. De Smet</p>
    </li>
    <li>
      <h3>Web Essentials</h3>
      <p>Credits: 6</p>
      <p>Docent: Prof. De Smet</p>
    </li>
  </ul>
  <button @click="route">Naar mijn Home</button>
</template>
