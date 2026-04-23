<template>
  <div class="layout-container">
    <!-- 顶部导航 -->
    <el-header class="header">
      <div class="header-left">
        <h1 class="logo">不良资产数智化平台</h1>
      </div>
      <div class="header-right">
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          router
          background-color="#001529"
          text-color="#fff"
          active-text-color="#1890ff"
        >
          <el-menu-item index="/asset">资产管理</el-menu-item>
        </el-menu>
        <el-dropdown @command="handleCommand" class="user-dropdown">
          <span class="user-info">
            <i class="el-icon-user"></i>
            {{ username }}
            <i class="el-icon-arrow-down"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </el-header>
    
    <!-- 主体内容 -->
    <el-main class="main-content">
      <router-view />
    </el-main>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'Layout',
  
  computed: {
    ...mapGetters(['username']),
    activeMenu() {
      const path = this.$route.path;
      if (path.startsWith('/asset')) return '/asset';
      return path;
    },
  },
  
  methods: {
    ...mapActions(['logout']),
    
    handleCommand(command) {
      if (command === 'logout') {
        this.logout().then(() => {
          this.$router.push('/login');
        });
      } else if (command === 'profile') {
        this.$message.info('个人中心功能开发中');
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.layout-container {
  min-height: 100vh;
  
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #001529;
    padding: 0 24px;
    
    .header-left {
      .logo {
        color: #fff;
        font-size: 20px;
        margin: 0;
      }
    }
    
    .header-right {
      display: flex;
      align-items: center;
      gap: 24px;
      
      .user-dropdown {
        cursor: pointer;
        
        .user-info {
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
        }
      }
    }
  }
  
  .main-content {
    background-color: #f0f2f5;
    padding: 24px;
  }
}
</style>
