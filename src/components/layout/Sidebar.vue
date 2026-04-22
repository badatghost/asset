<template>
  <el-container class="app-container">
    <!-- 侧边栏 -->
    <el-aside 
      :width="isCollapse ? '64px' : '200px'"
      class="aside-container"
    >
      <!-- Logo -->
      <div class="logo-container">
        <img v-if="logo" :src="logo" class="logo" />
        <span v-else class="title">{{ title }}</span>
      </div>
      
      <!-- 菜单 -->
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :unique-opened="true"
        :collapse-transition="false"
        mode="vertical"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
      >
        <sidebar-item 
          v-for="route in permission_routes" 
          :key="route.path" 
          :item="route" 
          :base-path="route.path"
        />
      </el-menu>
    </el-aside>
  </el-container>
</template>

<script>
import { mapGetters } from 'vuex'
import SidebarItem from './SidebarItem'

export default {
  name: 'Sidebar',
  components: { SidebarItem },
  computed: {
    ...mapGetters([
      'permission_routes',
      'sidebar'
    ]),
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    isCollapse() {
      return !this.sidebar.opened
    },
    title() {
      return '不良资产平台'
    },
    logo() {
      return require('@/assets/images/logo.png')
    }
  }
}
</script>

<style lang="scss" scoped>
.aside-container {
  background-color: #304156;
  height: 100vh;
  overflow: hidden;
}

.logo-container {
  height: 60px;
  line-height: 60px;
  text-align: center;
  
  .logo {
    height: 40px;
    vertical-align: middle;
  }
  
  .title {
    color: #fff;
    font-size: 18px;
    font-weight: bold;
  }
}

.el-menu {
  border: none;
}
</style>
