<template>
    <div class="bg-primary text-white text-center m-2 p-3">
        <h3>Product: {{ name }}</h3>
        <h4>Price: {{ currency(gettotalprice(lowtaxrate), 2) }} (low rate)</h4>
        <h5>Price: {{ currency(gettotalprice(hightaxrate), 3) }}</h5>
    </div>
</template>


<script setup lang="ts">

import { ref, computed } from "vue"

const name = ref("kayak")
const price = ref(275)
const lowtaxrate = 12
const hightaxrate = 20

function gettotalprice(taxrate: number) {
    return price.value + (price.value * (taxrate / 100))
}

function currency(value: any, places = 2): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: places,
        maximumFractionDigits: places
    }).format(value)
}

// function currency(value: number, places = 2): string {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//     minimumFractionDigits: places,
//     maximumFractionDigits: places
//   }).format(value)
// }

</script>

<style lang="css" scoped>

</style>