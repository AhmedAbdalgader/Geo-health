<template>
  <Slider v-model='volume' :min='0' :max='1000' label='Volume' />
</template>

<script setup>
import { ref } from 'vue';
import Slider from '~/components/Slider.vue';

const volume = ref(50)
</script>
