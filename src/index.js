import GanttChart from './components/GanttChart.vue'
import './styles/gantt.css'

const GanttPlugin = {
  install(app, options = {}) {
    const componentName = options.componentName || 'GanttChart'
    app.component(componentName, GanttChart)
  }
}

export { GanttChart }
export default GanttPlugin
