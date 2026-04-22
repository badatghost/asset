/**
 * API 系统认证模块
 * 
 * 提供登录、注册、获取用户信息等接口
 */

import request from '@/utils/request'

/**
 * 用户登录
 * @param {Object} data 登录参数 { username, password }
 */
export function login(data) {
  return request({
    url: '/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  })
}

/**
 * 获取用户信息
 */
export function getInfo() {
  return request({
    url: '/getInfo',
    method: 'get'
  })
}

/**
 * 用户登出
 */
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

/**
 * 用户注册
 * @param {Object} data 注册参数
 */
export function register(data) {
  return request({
    url: '/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data
  })
}

/**
 * 刷新 Token
 */
export function refreshToken() {
  return request({
    url: '/refresh',
    method: 'post'
  })
}
