import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Books from '../views/Books.vue'
import MyRequests from '../views/MyRequests.vue'
import AdminPanel from '../views/AdminPanel.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/books',
        name: 'Books',
        component: Books
    },
    {
        path: '/my-requests',
        name: 'MyRequests',
        component: MyRequests,
        meta: { requiresAuth: true }
    },
    {
        path: '/admin',
        name: 'AdminPanel',
        component: AdminPanel,
        meta: { requiresAuth: true, requiresAdmin: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || '{}')

    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!token) {
            next('/login')
            return
        }
    }

    if (to.matched.some(record => record.meta.requiresAdmin)) {
        if (user.role !== 'admin') {
            next('/')
            return
        }
    }

    next()
})

export default router
