<script setup>
defineProps({
    title:{
        type:String,
        required:true
    },
    cats:{
        type:[Object],
        required: true
    }
})

const emit = defineEmits(['adopt'])
</script>

<template>
    <h2>{{ title }}</h2>
    <div v-for="cat in cats" :key="cat.id"
    :class="{
        'duur': cat.price>500,
      }">
        <img :src="`cats/${cat.imgPath}`" alt="cat">
        <p>{{ cat.name }}</p>
        <p>{{ cat.price }}</p>
        <button @click="emit('adopt',cat)">ADOPT ME!!!</button>
    </div>
</template>

<style scoped>
img{
    max-height: 150px;
}

.duur{
    border: 5px solid black;
}
</style>