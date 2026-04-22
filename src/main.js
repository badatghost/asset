/**
 * Vue 入口文件
 * 不良资产数智化生态平台
 */

import Vue from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'

// 引入全局样式
import '@/assets/styles/index.scss'

// 引入 Element UI
import Element from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// 引入全局组件
import components from './components'

// 引入指令
import directive from './directive'

// 引入过滤器
import * as filters from './filters'

// 引入工具类
import * as utils from './utils'
import request from './utils/request'
import auth from './utils/auth'

// 注册过滤器
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})

// 注册指令
Object.keys(directive).forEach(key => {
  Vue.directive(key, directive[key])
})

// 挂载到 Vue 原型
Vue.prototype.$utils = utils
Vue.prototype.$request = request
Vue.prototype.$auth = auth

// 使用 Element UI
Vue.use(Element, {
  size: 'medium'
})

// 关闭生产提示
Vue.config.productionTip = false

// 创建 Vue 实例
new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
