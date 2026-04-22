<template>
  <el-menu
    :unique-opened="true"
    class="el-menu-vertical"
    :collapse="isCollapse"
    background-color="#304156"
    text-color="#bfcbd9"
    active-text-color="#409EFF"
  >
    <template v-for="item in item.children">
      <template v-if="!item.hidden && item.children">
        <el-submenu :key="item.path" :index="resolvePath(item.path)">
          <template slot="title">
            <i v-if="item.meta && item.meta.icon" :class="item.meta.icon"></i>
            <span slot="title">{{ item.meta.title }}</span>
          </template>
          <sidebar-item
            v-for="child in item.children"
            :key="child.path"
            :item="child"
            :base-path="resolvePath(child.path)"
          />
        </el-submenu>
      </template>
      <template v-else>
        <el-menu-item 
          :key="item.path" 
          :index="resolvePath(item.path)"
          @click="handleClick(item)"
        >
          <i v-if="item.meta && item.meta.icon" :class="item.meta.icon"></i>
          <span slot="title">{{ item.meta.title }}</span>
        </el-menu-item>
      </template>
    </template>
  </el-menu>
</template>

<script>
export default {
  name: 'SidebarItem',
  props: {
    item: {
      type: Object,
      required: true
    },
    basePath: {
      type: String,
      default: ''
    }
  },
  computed: {
    isCollapse() {
      return !this.$store.state.app.sidebar.opened
    }
  },
  methods: {
    resolvePath(routePath) {
      return routePath
    },
    handleClick(item) {
      this.$router.push({
        path: this.resolvePath(item.path)
      })
    }
  }
}
</script>

<style scoped>
.el-menu-vertical:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>
