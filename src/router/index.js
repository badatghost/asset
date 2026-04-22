/**
 * Vue Router 配置
 * 不良资产数智化生态平台
 * 
 * RuoYi-Vue 风格路由配置
 */

import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* 布局组件 */
import Layout from '@/components/layout/Layout'

/* 路由懒加载 */
const _import = require('@/router/import')

/**
 * 基础路由配置
 */
export const constantRoutes = [
  // 首页
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: _import('home/index'),
        meta: { title: '首页', icon: 'dashboard' }
      }
    ]
  },
  
  // 登录页
  {
    path: '/login',
    component: _import('system/login'),
    hidden: true,
    meta: { title: '登录' }
  },
  
  // 注册页
  {
    path: '/register',
    component: _import('system/register'),
    hidden: true,
    meta: { title: '注册' }
  },
  
  // 忘记密码
  {
    path: '/forgot-password',
    component: _import('system/forgot-password'),
    hidden: true,
    meta: { title: '忘记密码' }
  },
  
  // 404
  {
    path: '/404',
    component: _import('error/404'),
    hidden: true
  },
  
  // 数据看板
  {
    path: '/dashboard',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Dashboard',
        component: _import('dashboard/index'),
        meta: { title: '数据看板', icon: 'dashboard' }
      }
    ]
  },
  
  // 数据分析
  {
    path: '/analytics',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Analytics',
        component: _import('dashboard/analytics'),
        meta: { title: '数据分析', icon: 'chart' }
      }
    ]
  },
  
  // 资产管理
  {
    path: '/asset-management',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'AssetList',
        component: _import('asset/index'),
        meta: { title: '资产列表', icon: 'asset' }
      }
    ]
  },
  
  // 资产管理 - 新建资产
  {
    path: '/asset-management/new',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'AssetCreate',
        component: _import('asset/new/index'),
        meta: { title: '新建资产', icon: 'add' }
      }
    ]
  },
  
  // 资产管理 - AI 分析
  {
    path: '/asset-management/new/ai-analysis',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'AIAnalysis',
        component: _import('asset/new/ai-analysis'),
        meta: { title: 'AI 分析', icon: 'ai' }
      }
    ]
  },
  
  // 资产管理 - 资产详情
  {
    path: '/asset-management/:assetId',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'AssetDetail',
        component: _import('asset/detail'),
        meta: { title: '资产详情', icon: 'detail' }
      }
    ]
  },
  
  // 智能估值
  {
    path: '/valuation',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Valuation',
        component: _import('valuation/index'),
        meta: { title: '智能估值', icon: 'valuation' }
      }
    ]
  },
  
  // 估值历史
  {
    path: '/valuation/history',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'ValuationHistory',
        component: _import('valuation/history'),
        meta: { title: '估值历史', icon: 'history' }
      }
    ]
  },
  
  // 估值报告
  {
    path: '/valuation/report',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'ValuationReport',
        component: _import('valuation/report'),
        meta: { title: '估值报告', icon: 'report' }
      }
    ]
  },
  
  // 资产市场
  {
    path: '/marketplace',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Marketplace',
        component: _import('market/index'),
        meta: { title: '资产市场', icon: 'market' }
      }
    ]
  },
  
  // 风险评估
  {
    path: '/risk',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Risk',
        component: _import('risk/index'),
        meta: { title: '风险评估', icon: 'risk' }
      }
    ]
  },
  
  // 尽职调查
  {
    path: '/due-diligence',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'DueDiligence',
        component: _import('risk/due-diligence'),
        meta: { title: '尽职调查', icon: 'investigation' }
      }
    ]
  },
  
  // 区块链存证
  {
    path: '/blockchain',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Blockchain',
        component: _import('blockchain/index'),
        meta: { title: '区块链存证', icon: 'blockchain' }
      }
    ]
  },
  
  // 数据核验
  {
    path: '/data-verification',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'DataVerification',
        component: _import('data/verification'),
        meta: { title: '数据核验', icon: 'verify' }
      }
    ]
  },
  
  // 数据治理
  {
    path: '/datagovernance',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'DataGovernance',
        component: _import('data/governance'),
        meta: { title: '数据治理', icon: 'governance' }
      }
    ]
  },
  
  // 生态合作
  {
    path: '/ecosystem',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Ecosystem',
        component: _import('cooperation/index'),
        meta: { title: '生态合作', icon: 'cooperation' }
      }
    ]
  },
  
  // 管理中心
  {
    path: '/management',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Management',
        component: _import('system/management'),
        meta: { title: '管理中心', icon: 'system' }
      }
    ]
  },
  
  // 404 路由 - 必须放在最后
  {
    path: '*',
    redirect: '/404',
    hidden: true
  }
]

/**
 * 动态路由（需要权限）
 * 根据用户权限动态添加
 */
export const dynamicRoutes = [
  // 用户管理
  {
    path: '/system/user',
    component: Layout,
    redirect: 'noredirect',
    alwaysShow: true,
    name: 'User',
    meta: { title: '用户管理', icon: 'user' },
    children: [
      {
        path: 'index',
        name: 'UserIndex',
        component: _import('system/user/index'),
        meta: { title: '用户管理', icon: 'user' }
      }
    ]
  },
  
  // 角色管理
  {
    path: '/system/role',
    component: Layout,
    redirect: 'noredirect',
    alwaysShow: true,
    name: 'Role',
    meta: { title: '角色管理', icon: 'role' },
    children: [
      {
        path: 'index',
        name: 'RoleIndex',
        component: _import('system/role/index'),
        meta: { title: '角色管理', icon: 'role' }
      }
    ]
  }
]

export default new Router({
  mode: 'history', // 开启 history 模式
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})
