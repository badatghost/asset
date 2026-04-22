<template>
  <div class="home-container">
    <el-row :gutter="20">
      <!-- 欢迎卡片 -->
      <el-col :span="24">
        <el-card class="welcome-card">
          <div class="welcome-content">
            <div class="welcome-text">
              <h2>欢迎回来，{{ name }}</h2>
              <p>不良资产数智化生态平台 - 全生命周期智能管理</p>
            </div>
            <div class="welcome-stats">
              <div class="stat-item">
                <span class="stat-value">{{ statistics.totalCount }}</span>
                <span class="stat-label">资产总数</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ statistics.inWarehouseCount }}</span>
                <span class="stat-label">在库资产</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ statistics.disposalCount }}</span>
                <span class="stat-label">处置中</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ statistics.litigationCount }}</span>
                <span class="stat-label">涉诉数量</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 功能入口 -->
    <el-row :gutter="20" class="mt-20">
      <el-col :span="6" v-for="item in featureList" :key="item.path">
        <el-card class="feature-card" shadow="hover" @click.native="handleClick(item.path)">
          <div class="feature-icon" :style="{ backgroundColor: item.color }">
            <i :class="item.icon"></i>
          </div>
          <div class="feature-content">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 数据图表 -->
    <el-row :gutter="20" class="mt-20">
      <el-col :span="12">
        <el-card>
          <div slot="header">资产分布</div>
          <div ref="pieChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">处置趋势</div>
          <div ref="lineChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Home',
  data() {
    return {
      statistics: {
        totalCount: 0,
        inWarehouseCount: 0,
        disposalCount: 0,
        litigationCount: 0
      },
      featureList: [
        {
          title: '资产管理',
          description: '资产列表、详情、筛选',
          icon: 'el-icon-box',
          path: '/asset-management',
          color: '#409EFF'
        },
        {
          title: '智能估值',
          description: '房产/资产智能估值',
          icon: 'el-icon-s-data',
          path: '/valuation',
          color: '#67C23A'
        },
        {
          title: '风险评估',
          description: '风险预警、尽职调查',
          icon: 'el-icon-warning',
          path: '/risk',
          color: '#E6A23C'
        },
        {
          title: '资产市场',
          description: '资产挂牌、交易撮合',
          icon: 'el-icon-shopping-cart',
          path: '/marketplace',
          color: '#F56C6C'
        }
      ]
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'avatar'
    ])
  },
  mounted() {
    this.initCharts()
  },
  methods: {
    handleClick(path) {
      this.$router.push(path)
    },
    initCharts() {
      // 初始化图表
      // 可使用 ECharts 或其他图表库
    }
  }
}
</script>

<style lang="scss" scoped>
.home-container {
  padding: 20px;
  
  .welcome-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    
    .welcome-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .welcome-text {
        h2 {
          margin-bottom: 8px;
          font-size: 24px;
        }
        
        p {
          opacity: 0.8;
        }
      }
      
      .welcome-stats {
        display: flex;
        gap: 40px;
        
        .stat-item {
          text-align: center;
          
          .stat-value {
            display: block;
            font-size: 32px;
            font-weight: bold;
          }
          
          .stat-label {
            font-size: 14px;
            opacity: 0.8;
          }
        }
      }
    }
  }
  
  .feature-card {
    cursor: pointer;
    transition: transform 0.3s;
    
    &:hover {
      transform: translateY(-5px);
    }
    
    .feature-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
      
      i {
        font-size: 28px;
        color: #fff;
      }
    }
    
    .feature-content {
      h3 {
        margin-bottom: 8px;
        font-size: 16px;
      }
      
      p {
        color: #999;
        font-size: 14px;
      }
    }
  }
  
  .mt-20 {
    margin-top: 20px;
  }
}
</style>
