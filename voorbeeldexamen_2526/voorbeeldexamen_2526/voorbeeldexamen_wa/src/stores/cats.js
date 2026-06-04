import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCatsStore = defineStore('cats', () => {
  const cats = ref([
    { id: 1, name: 'Abyssinian', price: 180, imgPath: 'abyssinian.jpg' },
    { id: 2, name: 'Maine Coon', price: 800, imgPath: 'maine-coon.jpg' },
    { id: 3, name: 'Ragdoll', price: 300, imgPath: 'ragdoll.jpg' },
    {
      id: 4,
      name: 'British Shorthair',
      price: 1200,
      imgPath: 'british-shorthair.jpg',
    },
  ])

  const avgPrice = computed(() =>{
    let count = 0;
    let total = 0;
    cats.value.forEach(cat => {
        count ++;
        total += cat.price;
    });
    return total/count;
  })

  return { cats, avgPrice }
})
