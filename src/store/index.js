/**
 * Vuex Store 配置
 * 不良资产数智化生态平台
 * 
 * RuoYi-Vue 风格状态管理
 */

import Vue from 'vue'
import Vuex from 'vuex'
import app from './modules/app'
import user from './modules/user'
import getters from './getters'

Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    app,
    user
  },
  getters
})

export default store
