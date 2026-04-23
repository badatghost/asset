<template>
  <div class="asset-detail">
    <el-card v-loading="loading">
      <div slot="header" class="card-header">
        <span>资产详情</span>
        <div class="actions">
          <el-button type="primary" icon="el-icon-edit" @click="handleEdit">
            编辑
          </el-button>
          <el-button icon="el-icon-back" @click="handleBack">返回</el-button>
        </div>
      </div>
      
      <el-descriptions :column="2" border class="detail-descriptions">
        <el-descriptions-item label="资产编号">
          {{ detail.assetNumber || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="债务人名称">
          {{ detail.debtorName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="资产包名称">
          {{ detail.assetPackageName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="资产包编号">
          {{ detail.assetPackageId || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="债权基准日">
          {{ detail.claimsBaselineDate || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="detail.status === '0' ? 'success' : 'danger'" size="small">
            {{ detail.status === '0' ? '正常' : '停用' }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
      
      <el-tabs type="border-card" class="detail-tabs">
        <el-tab-pane label="贷款信息">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="贷款合同编号">
              {{ detail.loanContractId || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="贷款银行">
              {{ detail.lendingBank || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="贷款类型">
              {{ detail.loanType || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="原借款金额(万元)">
              {{ formatNumber(detail.originalLoanAmount) }}
            </el-descriptions-item>
            <el-descriptions-item label="贷款起止日期">
              {{ detail.loanTermDateBegin }} 至 {{ detail.loanTermDateTerminate }}
            </el-descriptions-item>
            <el-descriptions-item label="逾期起始日">
              {{ detail.overdueStartDate || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        
        <el-tab-pane label="债权余额">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="基准日本金余额(万元)">
              {{ formatNumber(detail.baselinePrincipalBalance) }}
            </el-descriptions-item>
            <el-descriptions-item label="基准日利息余额(万元)">
              {{ formatNumber(detail.baselineInterestBalance) }}
            </el-descriptions-item>
            <el-descriptions-item label="基准日罚息余额(万元)">
              {{ formatNumber(detail.baselinePenaltyInterest) }}
            </el-descriptions-item>
            <el-descriptions-item label="基准日复利余额(万元)">
              {{ formatNumber(detail.baselineCompoundInterest) }}
            </el-descriptions-item>
            <el-descriptions-item label="基准日债权本息合计(万元)">
              <strong class="text-danger">{{ formatNumber(detail.baselineTotalClaims) }}</strong>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        
        <el-tab-pane label="代垫费用">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="诉讼费垫付(万元)">
              {{ formatNumber(detail.advancedLitigationFee) }}
            </el-descriptions-item>
            <el-descriptions-item label="其他代垫费用(万元)">
              {{ formatNumber(detail.otherAdvancedFees) }}
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script>
import { getAssetDetail } from '../api';

export default {
  name: 'AssetDetail',
  
  data() {
    return {
      loading: false,
      detail: {},
    };
  },
  
  created() {
    this.loadDetail();
  },
  
  methods: {
    async loadDetail() {
      this.loading = true;
      try {
        const res = await getAssetDetail(Number(this.$route.params.id));
        this.detail = res.data || res;
      } catch (error) {
        console.error('加载详情失败:', error);
        this.$message.error('加载详情失败');
      } finally {
        this.loading = false;
      }
    },
    
    handleEdit() {
      this.$router.push(`/asset/edit/${this.$route.params.id}`);
    },
    
    handleBack() {
      this.$router.push('/asset');
    },
    
    formatNumber(value) {
      if (value == null) return '-';
      return new Intl.NumberFormat('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
  },
};
</script>

<style lang="scss" scoped>
.asset-detail {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .detail-descriptions {
    margin-bottom: 24px;
  }
  
  .detail-tabs {
    .text-danger {
      color: #f56c6c;
    }
  }
}
</style>
