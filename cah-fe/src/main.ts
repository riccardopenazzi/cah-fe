/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'

import router from './router'

import { createPinia } from 'pinia'

const app = createApp(App)

registerPlugins(app)

app.use(router)

app.use(createPinia())

app.mount('#app')
