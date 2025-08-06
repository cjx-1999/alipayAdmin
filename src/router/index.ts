import { createRouter, createWebHashHistory, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { dynamicRouter } from './dynamicRouter'
import layout from '@/layout/index.vue'

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        redirect: '/product',
        component: layout,
        children: [
            ...dynamicRouter
        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/pages/login/index.vue')
    },
    {
        path: '/:catchAll(.*)',
        name: '/404',
        component: () => import('@/pages/404/index.vue')
    },
    {
        path: '/403',
        name: '403',
        component: () => import('@/pages/403/index.vue')
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const token = sessionStorage.getItem('Authorization')
    if (!token && to.path != '/login') {
        router.replace('/login')
    } else {
        next()
    }
})

export default router
