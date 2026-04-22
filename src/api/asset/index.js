/**
 * API 资产管理模块
 * 
 * 提供资产列表、详情、创建等接口
 */

import request from '@/utils/request'

/**
 * 获取资产列表
 * @param {Object} params 查询参数
 */
export function getAssetList(params) {
  return request({
    url: '/asset/list',
    method: 'get',
    params
  })
}

/**
 * 获取资产详情
 * @param {String} assetId 资产编号
 */
export function getAssetDetail(assetId) {
  return request({
    url: `/asset/${assetId}`,
    method: 'get'
  })
}

/**
 * 获取资产统计
 */
export function getAssetStatistics() {
  return request({
    url: '/asset/statistics',
    method: 'get'
  })
}

/**
 * 创建资产
 * @param {Object} data 资产数据
 */
export function createAsset(data) {
  return request({
    url: '/asset/create',
    method: 'post',
    data
  })
}

/**
 * 更新资产
 * @param {String} assetId 资产编号
 * @param {Object} data 资产数据
 */
export function updateAsset(assetId, data) {
  return request({
    url: `/asset/${assetId}`,
    method: 'put',
    data
  })
}

/**
 * 删除资产
 * @param {String} assetId 资产编号
 */
export function deleteAsset(assetId) {
  return request({
    url: `/asset/${assetId}`,
    method: 'delete'
  })
}

/**
 * 导出资产
 * @param {Object} params 查询参数
 */
export function exportAsset(params) {
  return request({
    url: '/asset/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
