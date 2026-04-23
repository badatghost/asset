/**
 * 不良资产数智化生态平台 - API 模块
 * 
 * 对接 RuoYi Spring Boot 后端 /system/claims 接口
 * 后端 Controller: NpaNonPerformingClaimsController
 * 接口路径前缀: /system/claims
 */

import axios from 'axios';
import { Message } from 'element-ui';

// ==================== API 基础配置 ====================

// 后端 API 地址（从环境变量读取）
const BASE_URL = process.env.VUE_APP_API_URL || 'http://localhost:8080';

/**
 * 创建 axios 实例
 */
const service = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加 token
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    
    // RuoYi 标准响应格式: { code: 200, msg: '操作成功', data: ... }
    if (res.code !== 200) {
      Message.error(res.msg || '操作失败');
      return Promise.reject(new Error(res.msg || '操作失败'));
    }
    
    return res;
  },
  (error) => {
    console.error('API Error:', error);
    Message.error(error.message || '网络请求失败');
    return Promise.reject(error);
  }
);

// ==================== API 接口 ====================

/**
 * 查询债权及债务人基本信息列表
 * GET /system/claims/list
 * 
 * @param {Object} query 查询参数
 * @returns {Promise} 分页结果
 */
export function getAssetList(query = {}) {
  return service.get('/system/claims/list', {
    params: query,
  });
}

/**
 * 获取债权及债务人基本信息详细信息
 * GET /system/claims/{npcId}
 * 
 * @param {number} npcId 资产ID
 * @returns {Promise} 详情
 */
export function getAssetDetail(npcId) {
  return service.get(`/system/claims/${npcId}`);
}

/**
 * 新增债权及债务人基本信息
 * POST /system/claims
 * 
 * @param {Object} data 资产数据
 * @returns {Promise} 新增结果
 */
export function createAsset(data) {
  return service.post('/system/claims', data);
}

/**
 * 修改债权及债务人基本信息
 * PUT /system/claims
 * 
 * @param {Object} data 资产数据
 * @returns {Promise} 修改结果
 */
export function updateAsset(data) {
  return service.put('/system/claims', data);
}

/**
 * 删除债权及债务人基本信息（批量）
 * DELETE /system/claims/{npcIds}
 * 
 * @param {Array} npcIds ID数组
 * @returns {Promise} 删除结果
 */
export function deleteAsset(npcIds) {
  return service.delete(`/system/claims/${npcIds.join(',')}`);
}

/**
 * 导出债权及债务人基本信息
 * POST /system/claims/export
 * 
 * @param {Object} query 查询参数
 * @returns {Blob} 文件流
 */
export function exportAsset(query) {
  return service.post('/system/claims/export', query, {
    responseType: 'blob',
  });
}

// ==================== 认证接口 ====================

/**
 * 用户登录
 * POST /login
 * 
 * @param {Object} data { username, password }
 * @returns {Promise} 登录结果
 */
export function login(data) {
  return service.post('/login', data);
}

/**
 * 获取用户信息
 * GET /getInfo
 * 
 * @returns {Promise} 用户信息
 */
export function getUserInfo() {
  return service.get('/getInfo');
}

/**
 * 退出登录
 * POST /logout
 * 
 * @returns {Promise} 退出结果
 */
export function logout() {
  return service.post('/logout');
}

export default {
  // 资产接口
  getAssetList,
  getAssetDetail,
  createAsset,
  updateAsset,
  deleteAsset,
  exportAsset,
  
  // 认证接口
  login,
  getUserInfo,
  logout,
};
