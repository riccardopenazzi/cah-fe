import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import HomePage from '@/views/home-page.vue';

const routes: RouteRecordRaw[] = [
	{ path: '/', component: HomePage, name: 'HomePage' },
	{ path: '/create-room', component: () => import('@/views/create-room.vue'), name: 'CreateRoom' },
]

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes,
});

export default router;
