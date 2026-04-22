/**
 * SVG 图标自动导入
 * 
 * 导入 src/assets/icons 目录下的所有 SVG 图标
 */

import Vue from 'vue'

// 获取所有 svg 文件
const req = require.context('./svg', false, /\.svg$/)

// 遍历并注册
req.keys().forEach(filename => {
  const name = filename.replace(/^\.\/(.*)\.\w+$/, '$1')
  Vue.component(`svg-${name}`, {
    render(h) {
      return h('svg', {
        attrs: {
          'aria-hidden': true
        },
        domProps: {
          innerHTML: req(filename).default
        }
      })
    }
  })
})
