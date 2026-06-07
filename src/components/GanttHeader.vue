<script setup>
import { formatDay, formatWeekday, isSameDay } from '../utils/date.js'

defineProps({
  days: {
    type: Array,
    required: true
  },
  dayWidth: {
    type: Number,
    required: true
  },
  locale: {
    type: String,
    required: true
  }
})

const today = new Date()
</script>

<template>
  <div class="vg-header">
    <div
      v-for="day in days"
      :key="day.toISOString()"
      class="vg-header__day"
      :class="{ 'is-today': isSameDay(day, today) }"
      :style="{ width: `${dayWidth}px` }"
    >
      <strong>{{ formatDay(day, locale) }}</strong>
      <span>{{ formatWeekday(day, locale) }}</span>
    </div>
  </div>
</template>
