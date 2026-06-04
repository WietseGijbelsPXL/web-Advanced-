<script setup>
import { onMounted, onUpdated, reactive, ref, watch } from 'vue'

const item = ref('')
const lijst = reactive([])

function voegToe() {
  lijst.push(item.value)
}

function verwijder(index) {
  lijst.splice(index, 1)
}

watch(lijst, (newlijst) => {
  localStorage.setItem('lijst', JSON.stringify(newlijst))
})

onMounted(() => {
  const storageLijst = JSON.parse(localStorage.getItem('lijst') || [])
  lijst.push(...storageLijst)
})
</script>

<template>
  <div>
    <input type="text" v-model="item" />
    <button @click="voegToe">Toevoegen</button>
  </div>

  <div>
    <ul>
      <li v-for="(value, index) in lijst" :key="index">
        <p>{{ value }}</p>
        <button @click="verwijder(index)">Verwijder</button>
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
