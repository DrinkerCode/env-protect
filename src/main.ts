import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from "./router";
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import locale from 'element-plus/es/locale/lang/zh-cn'
const app = createApp(App);
import { createPinia } from 'pinia'
const pinia = createPinia()
app.use(pinia)
app.use(ElementPlus, { locale })
app.use(router);
app.mount('#app')