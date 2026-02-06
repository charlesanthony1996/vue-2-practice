<!-- <template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: {{ name }}</h3>
        <h3>Price: ${{ totalPrice.toFixed(2) }}</h3>
    </div>

</template>


<script setup lang="ts">
import {ref, computed } from "vue"

const name = ref('charles')
const price = ref(275)
const taxRate = ref(12)

const totalPrice = computed(() => {
    let tp = price.value + (price.value * (taxRate.value / 100))
    console.log(`Calculated: ${tp} (${taxRate.value})`)
    return tp
})

</script>

<style scoped lang="sass">

</style> -->