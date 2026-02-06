<!-- calculating data values in a method -->
 <template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: {{ name }}</h3>
        <h4>Price: ${{ lowtotalprice.toFixed(2) }}</h4>
        <h4>Price: ${{ hightotalprice.toFixed(2) }}</h4>
    </div>
 </template>

 <script lang="ts" setup>
 import { ref, computed } from 'vue'

 const name = ref("kayak")
 const price = ref(275)
 const lowTaxRate = ref(12)
 const highTaxRate = ref(20)

 const lowtotalprice = computed(() => {
    let tp = price.value + (price.value * (lowTaxRate.value / 100))
    return tp
 })

 const hightotalprice = computed(() => {
    let tp = price.value + (price.value * (highTaxRate.value / 100))
    return tp
 })
</script>

<style scoped>

</style>