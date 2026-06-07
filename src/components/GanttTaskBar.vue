<script setup>
defineProps({
  task: {
    type: Object,
    required: true
  },
  bar: {
    type: Object,
    required: true
  },
  barHeight: {
    type: Number,
    required: true
  }
})

defineEmits(['select'])
</script>

<template>
  <button
    class="vg-task-bar"
    :style="{
      left: `${bar.left}px`,
      width: `${bar.width}px`,
      height: `${barHeight}px`,
      backgroundColor: task.color || undefined
    }"
    :title="`${task.name} (${task.progress}%)`"
    type="button"
    @click="$emit('select', task)"
  >
    <span class="vg-task-bar__progress" :style="{ width: `${task.progress}%` }" />
    <span class="vg-task-bar__label">{{ task.name }}</span>
  </button>
</template>
