<!-- side effects in computed properties, pg 269 -->
 <!-- <template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: {{ name }}</h3>
        <h3>Price: ${{ totalPrice.toFixed(2) }}</h3>
    </div>


 </template>

 <script setup lang="ts">
 import { ref, computed, reactive } from 'vue'

 const data = ref({name: 'kayak', price: 275, taxRate: 12, counter: 0})

 const totalPrice = computed(() => {
    return data.value.price + (data.value.price * data.value.taxRate / 100)
 })


</script>

<style scoped>

</style> -->