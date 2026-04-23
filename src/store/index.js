import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    // 用户信息
    userInfo: null,
    // Token
    token: localStorage.getItem('token') || '',
    // 资产列表
    assetList: [],
    // 资产详情
    assetDetail: null,
  },
  
  mutations: {
    SET_TOKEN(state, token) {
      state.token = token;
      localStorage.setItem('token', token);
    },
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo;
    },
    SET_ASSET_LIST(state, list) {
      state.assetList = list;
    },
    SET_ASSET_DETAIL(state, detail) {
      state.assetDetail = detail;
    },
    CLEAR_AUTH(state) {
      state.token = '';
      state.userInfo = null;
      localStorage.removeItem('token');
    },
  },
  
  actions: {
    // 登录
    async login({ commit }, credentials) {
      const { login } = await import('../api');
      const res = await login(credentials);
      if (res.code === 200) {
        commit('SET_TOKEN', res.token);
        return res;
      }
      throw new Error(res.msg);
    },
    
    // 获取用户信息
    async getUserInfo({ commit }) {
      const { getUserInfo } = await import('../api');
      const res = await getUserInfo();
      if (res.code === 200) {
        commit('SET_USER_INFO', res.user);
        return res.user;
      }
      throw new Error(res.msg);
    },
    
    // 退出登录
    async logout({ commit }) {
      const { logout } = await import('../api');
      await logout();
      commit('CLEAR_AUTH');
    },
  },
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.userInfo?.userName || '',
  },
});
