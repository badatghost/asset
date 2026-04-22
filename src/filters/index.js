/**
 * 全局过滤器
 * 
 * 提供常用的过滤器函数
 */

import { formatDate, formatMoney, formatFileSize } from '@/utils'

/**
 * 日期格式化过滤器
 * @param {Date|String|Number} date 日期
 * @param {String} format 格式
 */
Vue.filter('dateFormat', (date, format = 'yyyy-MM-dd HH:mm:ss') => {
  return formatDate(date, format)
})

/**
 * 金额格式化过滤器
 * @param {Number} amount 金额
 * @param {Number} decimals 小数位数
 */
Vue.filter('moneyFormat', (amount, decimals = 2) => {
  return formatMoney(amount, decimals)
})

/**
 * 文件大小格式化过滤器
 * @param {Number} bytes 字节
 */
Vue.filter('fileSizeFormat', (bytes) => {
  return formatFileSize(bytes)
})

export default {
  dateFormat: formatDate,
  moneyFormat: formatMoney,
  fileSizeFormat: formatFileSize
}
