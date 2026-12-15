import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/css/index.css'

import App from '@/App.vue'
import router from '@/router'
import { vTooltip } from '@core/directives/tooltip.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.directive('tooltip', vTooltip)

app.mount('#app')
