/**
 * 全局组件注册
 * 
 * 自动导入 src/components 目录下的所有组件
 */

import Vue from 'vue'

// 导入布局组件
import Layout from './layout/Layout'
import Sidebar from './layout/Sidebar'
import Navbar from './layout/Navbar'
import AppMain from './layout/AppMain'
import TagsView from './layout/TagsView'
import ScrollPane from './layout/ScrollPane'

// 注册全局组件
const components = {
  Layout,
  Sidebar,
  Navbar,
  AppMain,
  TagsView,
  ScrollPane
}

Object.keys(components).forEach(key => {
  Vue.component(key, components[key])
})

export default components
