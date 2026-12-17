<template>
  <div class='slider-container'>
    <label v-if='label'>{{ label }}: {{ modelValue }}</label>
    <div class='slider-wrapper'>
      <input
        type='range'
        :min='min'
        :max='max'
        :step='step'
        :value='modelValue'
        @input='updateValue'
        class='slider'
      />
      <div class='slider-track'>
        <div class='slider-fill' :style='{ width: fillWidth }'></div>
      </div>
    </div>
    <div class='slider-labels'>
      <span>{{ min }}</span>
      <span>{{ max }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 50
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  step: {
    type: Number,
    default: 1
  },
  label: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const updateValue = (event) => {
  emit('update:modelValue', Number(event.target.value))
}

const fillWidth = computed(() => {
  const percentage = ((props.modelValue - props.min) / (props.max - props.min)) * 100
  return `${percentage}%`
})
</script>

<style scoped>
.slider-container {
  padding: 20px;
}

.slider-wrapper {
  position: relative;
  margin: 10px 0;
}

.slider {
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  outline: none;
  position: relative;
  z-index: 2;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background: #4CAF50;
  cursor: pointer;
  border-radius: 50%;
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  background: #4CAF50;
  cursor: pointer;
  border-radius: 50%;
  border: none;
}

.slider-track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 6px;
  background: #ddd;
  transform: translateY(-50%);
  pointer-events: none;
  z-index: 1;
}

.slider-fill {
  height: 100%;
  background: #4CAF50;
  transition: width 0.1s;
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
}
</style>
