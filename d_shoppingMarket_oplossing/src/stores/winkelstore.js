import {defineStore} from 'pinia'
import {ref, computed} from 'vue'

export const useWinkelStore = defineStore('winkel', () => {

  const producten = ref([]);
  const error = ref(null);
  const winkelmand = ref([])
  const addToCart = (product, quantity) => {
    const qty = Number(quantity) || 0
    if (!product || qty <= 0) return;
    const existing = winkelmand.value.find(i =>i.id ===product.id)
    if (existing) {
      existing.quantity += qty
    }
    else {
      winkelmand.value.push(
        { id: product.id,
          naam: product.naam,
          verkoopprijs: product.verkoopprijs,
          btw_percent: product.btw_percent,
          afbeelding_url: product.afbeelding_url,
        quantity: quantity,})
    }
  }
  const fetchProducten = async () => {
    try {
      // haal uw producten op uit de .json
      const res = await fetch('data/data.json');
      if(!res.ok) throw new Error('kan data.json niet laden');
      producten.value = await res.json();
    }
    catch (error) {
      error.value = error.message;
    }
  }

  const totaalExcl = computed(() => {
    return winkelmand.value.reduce((sum, item) => {
    const excl = item.verkoopprijs / (1 + item.btw_percent / 100)
    return sum + excl * item.quantity},0)
  })

  const totaalIncl = computed(() => {
    return winkelmand.value.reduce((sum, item) => {
      return sum + item.verkoopprijs * item.quantity
    }, 0)
  })

  const totaalBtw = computed(() =>
    totaalIncl.value - totaalExcl.value)


  return { producten, error, winkelmand,
    fetchProducten, addToCart, totaalExcl,
    totaalIncl, totaalBtw,}

})
