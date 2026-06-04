<script setup>
import { ref, onMounted } from 'vue'
import { useWinkelStore } from '@/stores/winkelstore.js'
import CatalogItem from '@/components/CatalogItem.vue'
import ShoppingOverview from '@/views/ShoppingOverview.vue'
const store = useWinkelStore()
const selectedProduct = ref(null)
const addSelectedToCart = () => {
  if (!selectedProduct.value) return
  store.addToCart(selectedProduct.value, quantity.value)
}
const quantity = ref(1)
onMounted(async () => {
  await store.fetchProducten()
})
const handleSelect = (product) => {
  // alert('emit geslaagd ...')
  selectedProduct.value = product
  quantity.value = 1
}
</script>

<template>
  <div class="shopping-layout">
    <section class="catalog-section">
      <h1>ProductenCatalogus</h1>
      <div v-if="store.error">FOUT: {{ store.error }}</div>
      <div v-else class="catalog-grid">
        <CatalogItem
          v-for="product in store.producten"
          :key="product.id"
          :product="product"
          @select="handleSelect"
        />
      </div>
    </section>
    <section class="cart-section">
      <h2>Winkelmand</h2>
      <div v-if="selectedProduct" class="selection-card">
        <h3>Geselecteerd: {{ selectedProduct.naam }}</h3>
        <p class="price">
          {{ selectedProduct.verkoopprijs.toFixed(2) }}
          ({{ selectedProduct.btw_percent }} % btw)
        </p>
        <label class="qty-label">
          Aantal: <input type="number"
                         min="1"
                         v-model.number="quantity" />
        </label>
        <button class="btn-primary" @click="addSelectedToCart">Voeg toe aan winkelmand</button>
      </div>
      <div v-else class="info">
        Klik op een product om te selecteren
      </div>
      <ShoppingOverview />
    </section>
  </div>
</template>

<style scoped>
.shopping-layout {
  display: grid;
  grid-template-columns: 2fr 1.3fr;
  gap: 1.5rem;
}

.catalog-section,
.cart-section {
  background: #fff;
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.catalog-section h1,
.cart-section h2 {
  margin-bottom: 0.75rem;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 1rem;
  margin-top: 0.5rem;
}

.selection-card {
  border-radius: 10px;
  padding: 0.75rem 1rem;
  background: #e3f2fd;
  margin-bottom: 1rem;
}

.price {
  margin: 0.25rem 0 0.75rem;
  font-weight: 600;
}

.qty-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.qty-label input {
  width: 80px;
  padding: 0.25rem 0.4rem;
  border-radius: 6px;
  border: 1px solid #90caf9;
}

.btn-primary {
  background: #1e88e5;
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 0.4rem 1rem;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition:
    background 0.15s ease,
    transform 0.05s ease;
}

.btn-primary:hover {
  background: #1565c0;
  transform: translateY(-1px);
}

.info {
  font-size: 0.9rem;
  color: #555;
}

.error {
  color: #c62828;
  font-weight: 600;
}

@media (max-width: 900px) {
  .shopping-layout {
    grid-template-columns: 1fr;
  }
}
</style>
