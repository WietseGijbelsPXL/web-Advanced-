<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true,
  }
})

const emit = defineEmits(['select'])

const handleClick = () => {
  emit('select', props.product)
}
</script>

<template>
  <article class="card">
    <div class="image-wrapper">
      <img :src="product.afbeelding_url" :alt="product.naam">
    </div>
    <div class="card-body">
      <h3>{{props.product.naam}}</h3>
      <p class="price">€ {{props.product.verkoopprijs.toFixed(2)}}</p>
      <p class="btw">{{product.btw_percent}} %</p>
      <button class="btn-select" type="button"
        @click="handleClick">Selecteer</button>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: #fafafa;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
}

.image-wrapper {
  width: 100%;
  padding-top: 60%;
  position: relative;
  background: #e0e0e0;
}

.image-wrapper img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 0.75rem 0.9rem 0.9rem;
}

.card-body h3 {
  font-size: 0.95rem;
  margin-bottom: 0.25rem;
}

.price {
  font-weight: 700;
  color: #1e88e5;
  margin-bottom: 0.1rem;
}

.btw {
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.btn-select {
  border: none;
  background: #fff;
  border-radius: 999px;
  padding: 0.25rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #1e88e5;
  border: 1px solid #90caf9;
  cursor: pointer;
  transition:
    background 0.12s ease,
    color 0.12s ease;
}

.card:hover .btn-select {
  background: #1e88e5;
  color: #fff;
}
</style>
