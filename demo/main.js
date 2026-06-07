import { createApp } from 'vue'
import GanttPlugin from '../src/index.js'
import App from './App.vue'
import './demo.css'

createApp(App).use(GanttPlugin).mount('#app')
