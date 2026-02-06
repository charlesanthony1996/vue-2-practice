<!-- defining a method in the app.vue file in the src folder -->
 <template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: {{ data.name }}</h3>
        <h4>Price: ${{ lowtotalprice.toFixed(2) }}</h4>
        <h4>Price: ${{ hightotalprice.toFixed(2) }}</h4>
    </div>
 </template>

 <script lang="ts" setup>
 import { ref, computed } from 'vue'

 const data = ref({ name: 'kayak', price: 275, lowtaxrate: 12, hightaxrate: 20})

  function gettotalprice(taxrate: number) {
    return data.value.price + (data.value.price * (taxrate / 100))
  }

 const lowtotalprice = computed(() => gettotalprice(data.value.lowtaxrate))

 const hightotalprice = computed(() => gettotalprice(data.value.hightaxrate))

</script>

<style scoped>

</style>