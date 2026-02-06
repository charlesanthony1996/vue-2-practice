<!-- monitoring data values with filters -->
 <!-- listing 11.15 adding a filter in the app.vue file in the src folder -->
 <template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: </h3>
        <h4>Price: {{ getTotalPrice(lowtaxrate) || currency  }} (High rate)</h4>
        <h5>Price: {{ getTotalPrice(hightaxrate) || currency }} (low rate)</h5>
        <span>{{  }}</span>
    </div>
 </template>

 <script lang="ts" setup>
 import { ref, computed } from 'vue'

 const name = ref("Kayak")
 const price = ref(275)
 const lowtaxrate = 12
 const hightaxrate = 20

 function getTotalPrice(taxRate: number) {
    return price.value + (price.value * (taxRate / 100))
 }

 const currency = computed((value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD"}).format(value)
 )

</script>

<style scoped>


</style>