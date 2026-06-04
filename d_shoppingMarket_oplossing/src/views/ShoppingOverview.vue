<script setup>
import { useWinkelStore } from '@/stores/winkelstore.js'
const store = useWinkelStore()
</script>

<template>
  <section class="overview">
    <h3>Overzicht aankopen</h3>
    <div v-if="store.winkelmand.length === 0" class="empty">
      Nog geen producten in de winkelmand
    </div>
    <table v-else class="overview-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Aantal</th>
          <th>Prijs incl. BTW</th>
          <th>Subtotaal incl. btw</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in store.winkelmand" :key="item.id">
          <td>{{ item.naam }}</td>
          <td>{{ item.quantity }}</td>
          <td>{{ item.verkoopprijs.toFixed(2) }}</td>
          <td>€ {{ (item.verkoopprijs * item.quantity).toFixed(2) }}</td>
        </tr>
      </tbody>
    </table>

    <div v-if="store.winkelmand.length" class="totals">
      <div class="totals-row">
        <span> Totaal excl. BTW</span>
        <span>€ {{ store.totaalExcl.toFixed(2) }}</span>
      </div>
      <div class="totals-row">
        <span> Totaal BTW</span>
        <span>€ {{ store.totaalBtw.toFixed(2) }}</span>
      </div>
      <div class="total-inc">
        <span> Totaal incl BTW</span>
        <span>€ {{ store.totaalIncl.toFixed(2) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.overview {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e0e0e0;
}

.overview h3 {
  margin-bottom: 0.5rem;
}

.empty {
  font-size: 0.9rem;
  color: #777;
}

.overview-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}

.overview-table th,
.overview-table td {
  padding: 0.4rem 0.3rem;
  border-bottom: 1px solid #eee;
  text-align: left;
}

.overview-table th {
  background: #f5f5f5;
  font-weight: 600;
}

.totals {
  border-radius: 10px;
  background: #f1f8e9;
  padding: 0.6rem 0.8rem;
}

.totals-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.2rem;
  font-size: 0.9rem;
}

.total-inc {
  font-weight: 700;
  border-top: 1px solid #c5e1a5;
  padding-top: 0.3rem;
  margin-top: 0.2rem;
}
</style>
