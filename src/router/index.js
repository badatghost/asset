import Vue from 'vue';
import VueRouter from 'vue-router';
import Layout from '../views/Layout.vue';
import AssetList from '../views/AssetList.vue';
import AssetForm from '../views/AssetForm.vue';
import AssetDetail from '../views/AssetDetail.vue';

Vue.use(VueRouter);

const routes = [
  {
    path: '/',
    redirect: '/asset',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/',
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'asset',
        name: 'AssetList',
        component: AssetList,
        meta: { title: '资产管理' },
      },
      {
        path: 'asset/new',
        name: 'AssetCreate',
        component: AssetForm,
        meta: { title: '新建资产' },
      },
      {
        path: 'asset/:id',
        name: 'AssetDetail',
        component: AssetDetail,
        meta: { title: '资产详情' },
      },
      {
        path: 'asset/edit/:id',
        name: 'AssetEdit',
        component: AssetForm,
        meta: { title: '编辑资产' },
      },
    ],
  },
];

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL || '/',
  routes,
});

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 不良资产数智化平台`;
  }
  
  // 检查登录状态
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token && to.path !== '/login') {
    next('/login');
  } else if (to.path === '/login' && token) {
    next('/asset');
  } else {
    next();
  }
});

export default router;
