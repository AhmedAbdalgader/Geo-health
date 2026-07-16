<template>
  <!-- <div class="container h-screen"> -->
  <ClientOnly>
    <Map />
    <template #fallback> Loading map... </template>
  </ClientOnly>
  <!-- </div> -->
</template>

<script setup>
import Map from '~/components/Map.vue';
</script>