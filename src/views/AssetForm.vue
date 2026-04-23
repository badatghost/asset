<template>
  <div class="asset-form">
    <el-card>
      <div slot="header" class="card-header">
        <span>{{ isEdit ? '编辑资产' : '新建资产' }}</span>
        <el-button icon="el-icon-back" @click="handleBack">返回</el-button>
      </div>
      
      <el-form
        ref="form"
        :model="formData"
        :rules="rules"
        label-width="140px"
        class="asset-form-body"
      >
        <!-- 基本信息 -->
        <div class="form-section">
          <h4>债权基本金融信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="资产编号" prop="assetNumber">
                <el-input v-model="formData.assetNumber" placeholder="自动生成或手动输入" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="债务人名称" prop="debtorName">
                <el-input v-model="formData.debtorName" placeholder="请输入债务人全称" />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="资产包名称" prop="assetPackageName">
                <el-input v-model="formData.assetPackageName" placeholder="请输入资产包名称" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="资产包编号" prop="assetPackageId">
                <el-input v-model="formData.assetPackageId" placeholder="请输入资产包编号" />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="债权基准日" prop="claimsBaselineDate">
                <el-date-picker
                  v-model="formData.claimsBaselineDate"
                  type="date"
                  placeholder="选择日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="贷款银行" prop="lendingBank">
                <el-input v-model="formData.lendingBank" placeholder="请输入贷款银行" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        
        <!-- 贷款信息 -->
        <div class="form-section">
          <h4>贷款信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="贷款合同编号" prop="loanContractId">
                <el-input v-model="formData.loanContractId" placeholder="请输入贷款合同编号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="贷款类型" prop="loanType">
                <el-select v-model="formData.loanType" placeholder="请选择" style="width: 100%">
                  <el-option label="流动资金贷款" value="流动资金贷款" />
                  <el-option label="固定资产贷款" value="固定资产贷款" />
                  <el-option label="项目贷款" value="项目贷款" />
                  <el-option label="贸易融资" value="贸易融资" />
                  <el-option label="其他" value="其他" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="原借款金额(万元)" prop="originalLoanAmount">
                <el-input-number
                  v-model="formData.originalLoanAmount"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="逾期起始日" prop="overdueStartDate">
                <el-date-picker
                  v-model="formData.overdueStartDate"
                  type="date"
                  placeholder="选择日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="贷款起止日期">
                <el-date-picker
                  v-model="loanTermRange"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%"
                  @change="handleLoanTermChange"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        
        <!-- 债权余额 -->
        <div class="form-section">
          <h4>债权余额信息（基准日）</h4>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="本金余额(万元)" prop="baselinePrincipalBalance">
                <el-input-number
                  v-model="formData.baselinePrincipalBalance"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="利息余额(万元)" prop="baselineInterestBalance">
                <el-input-number
                  v-model="formData.baselineInterestBalance"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="罚息余额(万元)" prop="baselinePenaltyInterest">
                <el-input-number
                  v-model="formData.baselinePenaltyInterest"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="复利余额(万元)" prop="baselineCompoundInterest">
                <el-input-number
                  v-model="formData.baselineCompoundInterest"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="本息合计(万元)" prop="baselineTotalClaims">
                <el-input-number
                  v-model="formData.baselineTotalClaims"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                  readonly
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        
        <!-- 代垫费用 -->
        <div class="form-section">
          <h4>代垫费用信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="诉讼费垫付(万元)" prop="advancedLitigationFee">
                <el-input-number
                  v-model="formData.advancedLitigationFee"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="其他代垫费用(万元)" prop="otherAdvancedFees">
                <el-input-number
                  v-model="formData.otherAdvancedFees"
                  :min="0"
                  :precision="2"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        
        <!-- 提交按钮 -->
        <div class="form-actions">
          <el-button type="primary" :loading="submitting" @click="handleSubmit">
            {{ isEdit ? '保存' : '创建' }}
          </el-button>
          <el-button @click="handleBack">取消</el-button>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { getAssetDetail, createAsset, updateAsset } from '../api';

export default {
  name: 'AssetForm',
  
  data() {
    return {
      submitting: false,
      formData: {
        assetNumber: '',
        debtorName: '',
        assetPackageName: '',
        assetPackageId: '',
        claimsBaselineDate: '',
        loanContractId: '',
        lendingBank: '',
        loanType: '',
        originalLoanAmount: 0,
        loanTermDateBegin: '',
        loanTermDateTerminate: '',
        overdueStartDate: '',
        baselinePrincipalBalance: 0,
        baselineInterestBalance: 0,
        baselinePenaltyInterest: 0,
        baselineCompoundInterest: 0,
        baselineTotalClaims: 0,
        advancedLitigationFee: 0,
        otherAdvancedFees: 0,
      },
      loanTermRange: [],
      rules: {
        debtorName: [
          { required: true, message: '请输入债务人名称', trigger: 'blur' },
        ],
        assetPackageName: [
          { required: true, message: '请输入资产包名称', trigger: 'blur' },
        ],
        claimsBaselineDate: [
          { required: true, message: '请选择债权基准日', trigger: 'change' },
        ],
      },
    };
  },
  
  computed: {
    isEdit() {
      return !!this.$route.params.id;
    },
  },
  
  watch: {
    // 自动计算本息合计
    'formData.baselinePrincipalBalance': 'calcTotalClaims',
    'formData.baselineInterestBalance': 'calcTotalClaims',
    'formData.baselinePenaltyInterest': 'calcTotalClaims',
    'formData.baselineCompoundInterest': 'calcTotalClaims',
  },
  
  created() {
    if (this.isEdit) {
      this.loadDetail();
    }
  },
  
  methods: {
    // 计算本息合计
    calcTotalClaims() {
      const { baselinePrincipalBalance, baselineInterestBalance, baselinePenaltyInterest, baselineCompoundInterest } = this.formData;
      this.formData.baselineTotalClaims =
        (baselinePrincipalBalance || 0) +
        (baselineInterestBalance || 0) +
        (baselinePenaltyInterest || 0) +
        (baselineCompoundInterest || 0);
    },
    
    // 加载详情
    async loadDetail() {
      try {
        const res = await getAssetDetail(Number(this.$route.params.id));
        const data = res.data || res;
        this.formData = {
          ...this.formData,
          ...data,
        };
        // 设置贷款期限范围
        if (data.loanTermDateBegin && data.loanTermDateTerminate) {
          this.loanTermRange = [data.loanTermDateBegin, data.loanTermDateTerminate];
        }
      } catch (error) {
        console.error('加载详情失败:', error);
        this.$message.error('加载详情失败');
      }
    },
    
    // 贷款期限变化
    handleLoanTermChange(val) {
      if (val) {
        this.formData.loanTermDateBegin = val[0];
        this.formData.loanTermDateTerminate = val[1];
      } else {
        this.formData.loanTermDateBegin = '';
        this.formData.loanTermDateTerminate = '';
      }
    },
    
    // 提交
    handleSubmit() {
      this.$refs.form.validate(async (valid) => {
        if (!valid) return;
        
        this.submitting = true;
        try {
          if (this.isEdit) {
            await updateAsset({
              ...this.formData,
              npcId: Number(this.$route.params.id),
            });
            this.$message.success('保存成功');
          } else {
            await createAsset(this.formData);
            this.$message.success('创建成功');
          }
          this.$router.push('/asset');
        } catch (error) {
          console.error('提交失败:', error);
        } finally {
          this.submitting = false;
        }
      });
    },
    
    // 返回
    handleBack() {
      this.$router.back();
    },
  },
};
</script>

<style lang="scss" scoped>
.asset-form {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .asset-form-body {
    max-width: 900px;
    
    .form-section {
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid #ebeef5;
      
      &:last-of-type {
        border-bottom: none;
      }
      
      h4 {
        margin-bottom: 20px;
        color: #303133;
        font-weight: 600;
      }
    }
    
    .form-actions {
      margin-top: 32px;
      text-align: center;
    }
  }
}
</style>
