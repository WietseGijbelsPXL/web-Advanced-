<script setup>
import CatList from '@/components/CatList.vue'
import { useCatsStore } from '@/stores/cats'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'

const catStore = useCatsStore()
const { cats } = storeToRefs(catStore)
const adoptedCount = ref(0)
const lastAdoptedName = ref('')

const avgPrice = computed(() => {
  if (!cats.value || cats.value.length === 0) return 0
  return Math.round(cats.value.reduce((total, cat) => total + cat.price, 0) / cats.value.length)
})

const adoptMessage = computed(() => {
  if (adoptedCount.value === 0) return ''
  return `Je hebt ${adoptedCount.value} kat${adoptedCount.value === 1 ? '' : 'ten'} geadopteerd. Laatste: ${lastAdoptedName.value}`
})

function Adopt(cat) {
  const index = cats.value.findIndex(c => c.id === cat.id)
  if (index === -1) return
  cats.value.splice(index, 1)
  adoptedCount.value += 1
  lastAdoptedName.value = cat.name
}
</script>

<template>
  <div>
    <p v-if="adoptMessage">{{ adoptMessage }}</p>
    <CatList
      :title="`Een gemiddelde kat kost: ${avgPrice} euro`"
      :cats="cats"
      @adopt="Adopt"
    />
  </div>
</template>
