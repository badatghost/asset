/**
 * API 智能估值模块
 * 
 * 提供估值计算、历史记录等接口
 */

import request from '@/utils/request'

/**
 * 估值计算
 * @param {Object} data 估值参数
 */
export function calculateValuation(data) {
  return request({
    url: '/valuation/calculate',
    method: 'post',
    data
  })
}

/**
 * 获取估值历史
 */
export function getValuationHistory() {
  return request({
    url: '/valuation/history',
    method: 'get'
  })
}

/**
 * 获取估值详情
 * @param {String} id 估值记录ID
 */
export function getValuationDetail(id) {
  return request({
    url: `/valuation/${id}`,
    method: 'get'
  })
}

/**
 * 删除估值记录
 * @param {String} id 估值记录ID
 */
export function deleteValuation(id) {
  return request({
    url: `/valuation/${id}`,
    method: 'delete'
  })
}

/**
 * 生成估值报告
 * @param {String} id 估值记录ID
 */
export function generateReport(id) {
  return request({
    url: `/valuation/${id}/report`,
    method: 'post'
  })
}
