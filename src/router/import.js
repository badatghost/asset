/**
 * 路由懒加载导入
 * 
 * 使用 require 语法实现路由懒加载
 * @param {String} viewPath 视图路径 (相对于 views 目录)
 * @returns {Function} 懒加载函数
 */
const _import = viewPath => () => import('@/views/' + viewPath + '.vue')

export default _import
