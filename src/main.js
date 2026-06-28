import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import DashboardView from './views/DashboardView.vue'
import UsersView from './views/UsersView.vue'
import UserDetailView from './views/UserDetailView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', component: DashboardView, name: 'dashboard' },
    { path: '/users', component: UsersView, name: 'users' },
    { path: '/users/:id', component: UserDetailView, name: 'user-detail' },
  ]
})

createApp(App).use(router).mount('#app')
