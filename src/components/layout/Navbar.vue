<template>
  <div class="navbar">
    <!-- 面包屑 -->
    <breadcrumb class="breadcrumb-container" />
    
    <!-- 右侧菜单 -->
    <div class="right-menu">
      <!-- 全屏 -->
      <screenfull class="right-menu-item hover-effect" />
      
      <!-- 尺寸切换 -->
      <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleSetSize">
        <div>
          <i class="el-icon-set-up"></i>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item 
            v-for="item of sizeList" 
            :key="item.value" 
            :disabled="size === item.value"
            :command="item.value"
          >
            {{ item.label }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      
      <!-- 用户信息 -->
      <el-dropdown class="right-menu-item hover-effect" trigger="click" @command="handleCommand">
        <div class="user-info">
          <img :src="avatar" class="user-avatar" />
          <span class="user-name">{{ name }}</span>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="profile">
            个人中心
          </el-dropdown-item>
          <el-dropdown-item command="setting">
            设置
          </el-dropdown-item>
          <el-dropdown-item divided command="logout">
            退出登录
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Breadcrumb from '@/components/Breadcrumb'
import Screenfull from '@/components/Screenfull'

export default {
  name: 'Navbar',
  components: { Breadcrumb, Screenfull },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'name'
    ]),
    size() {
      return this.$store.state.app.size
    },
    sizeList() {
      return [
        { label: '默认', value: 'default' },
        { label: '中等', value: 'medium' },
        { label: '小型', value: 'small' },
        { label: '超小', value: 'mini' }
      ]
    }
  },
  methods: {
    handleSetSize(size) {
      this.$ELEMENT.size = size
      this.$message({
        message: '设置成功',
        type: 'success'
      })
    },
    handleCommand(command) {
      switch (command) {
        case 'profile':
          this.$router.push('/profile')
          break
        case 'setting':
          this.$router.push('/setting')
          break
        case 'logout':
          this.logout()
          break
      }
    },
    async logout() {
      await this.$store.dispatch('user/logout')
      this.$router.push(`/login?redirect=${this.$route.fullPath}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);

  .breadcrumb-container {
    float: left;
  }

  .right-menu {
    float: right;
    height: 100%;
    display: flex;
    align-items: center;

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }

    .user-info {
      display: flex;
      align-items: center;
      
      .user-avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        margin-right: 8px;
      }
      
      .user-name {
        font-size: 14px;
      }
    }
  }
}
</style>
