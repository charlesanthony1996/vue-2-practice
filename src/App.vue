<template>
  <!-- <h3>Test Area</h3> -->
  <!-- <div class="bg-primary text-white text-center m-2 p-3">
    <h3>Product: {{ name }}</h3>
    <h3>Price: ${{ (price + (price * (taxRate /100))).toFixed(2) }}</h3>
    <h3>Price: ${{ totalPrice.toFixed(2) }}</h3>
  </div> -->
  <!-- <MonitoringProperty></MonitoringProperty> -->
  <!-- <MonitoringProperty2></MonitoringProperty2> -->
  <!-- <MonitoringProperty3></MonitoringProperty3> -->
  <!-- <MonitoringProperty4></MonitoringProperty4> -->
  <!-- <MonitoringProperty5></MonitoringProperty5> -->
  <!-- <MonitoringProperty6></MonitoringProperty6> -->
   <MonitoringProperty7></MonitoringProperty7>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import MonitoringProperty2 from './views/MonitoringProperty2.vue'
import MonitoringProperty from './views/MonitoringProperty.vue'
import MonitoringProperty3 from './views/MonitoringProperty3.vue'
import MonitoringProperty4 from './views/MonitoringProperty4.vue'
import MonitoringProperty5 from './views/MonitoringProperty5.vue'
import MonitoringProperty6 from './views/MonitoringProperty6.vue'
import MonitoringProperty7 from './views/MonitoringProperty7.vue'

// const name = ref('kayak')
// const price = ref(275)
// const taxRate = ref(12)

// const totalPrice = computed(() => price.value + (price.value * taxRate.value / 100))


</script>

<style lang="scss">

</style>
