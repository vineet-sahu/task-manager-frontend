import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './routes'

import { useAuthStore } from './stores/auth';


const pinia = createPinia();

const app = createApp(App);

app.use(pinia)
.use(router);

// Set User when App first time load
const authStore = useAuthStore()
authStore.fetchUser().finally(() => {
  app.mount('#app')
})