/**
 * API 市场模块
 * 
 * 提供市场概览、交易数据等接口
 */

import request from '@/utils/request'

/**
 * 获取市场概览
 */
export function getMarketOverview() {
  return request({
    url: '/market/overview',
    method: 'get'
  })
}

/**
 * 获取资产类型分布
 */
export function getAssetTypeDistribution() {
  return request({
    url: '/market/distribution',
    method: 'get'
  })
}

/**
 * 获取区域分布
 */
export function getRegionalDistribution() {
  return request({
    url: '/market/region',
    method: 'get'
  })
}

/**
 * 获取市场趋势
 * @param {Object} params 查询参数
 */
export function getMarketTrends(params) {
  return request({
    url: '/market/trends',
    method: 'get',
    params
  })
}
