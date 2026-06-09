import { createRouter, createWebHistory } from 'vue-router'

import Home from './pages/Home.vue'
import App1 from './pages/App1.vue'
import App2 from "./pages/App2.vue";

const routes = [
    {
        path: '/',
        component: Home
    },

    {
        path: '/home',
        component: Home
    },
    {
        path: '/app1',
        component: App1
    },
    {
        path: '/app2',
        component: App2
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router