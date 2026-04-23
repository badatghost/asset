<template>
  <div class="asset-list">
    <el-card>
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="queryParams" class="search-form">
        <el-form-item label="关键词">
          <el-input
            v-model="queryParams.keyword"
            placeholder="资产编号/债务人名称"
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="资产包">
          <el-input
            v-model="queryParams.assetPackageName"
            placeholder="资产包名称"
            clearable
            style="width: 180px"
          />
        </el-form-item>
        <el-form-item label="贷款银行">
          <el-input
            v-model="queryParams.lendingBank"
            placeholder="贷款银行"
            clearable
            style="width: 160px"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="queryParams.status"
            placeholder="请选择"
            clearable
            style="width: 120px"
          >
            <el-option label="正常" value="0" />
            <el-option label="停用" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleQuery">
            查询
          </el-button>
          <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
      
      <!-- 操作按钮 -->
      <div class="toolbar">
        <el-button
          type="primary"
          icon="el-icon-plus"
          @click="handleCreate"
        >
          新建
        </el-button>
        <el-button
          type="danger"
          icon="el-icon-delete"
          :disabled="selectedIds.length === 0"
          @click="handleBatchDelete"
        >
          批量删除
        </el-button>
        <el-button
          type="success"
          icon="el-icon-download"
          @click="handleExport"
        >
          导出
        </el-button>
      </div>
      
      <!-- 数据表格 -->
      <el-table
        v-loading="loading"
        :data="tableData"
        @selection-change="handleSelectionChange"
        stripe
      >
        <el-table-column type="selection" width="55" />
        <el-table-column label="资产编号" prop="assetNumber" width="150" />
        <el-table-column label="债务人名称" prop="debtorName" min-width="180" />
        <el-table-column label="资产包名称" prop="assetPackageName" width="180" />
        <el-table-column label="贷款银行" prop="lendingBank" width="120" />
        <el-table-column label="原借款金额(万元)" prop="originalLoanAmount" width="140" align="right">
          <template slot-scope="{ row }">
            {{ formatNumber(row.originalLoanAmount) }}
          </template>
        </el-table-column>
        <el-table-column label="本息合计(万元)" prop="baselineTotalClaims" width="140" align="right">
          <template slot-scope="{ row }">
            {{ formatNumber(row.baselineTotalClaims) }}
          </template>
        </el-table-column>
        <el-table-column label="债权基准日" prop="claimsBaselineDate" width="120" />
        <el-table-column label="状态" prop="status" width="80">
          <template slot-scope="{ row }">
            <el-tag :type="row.status === '0' ? 'success' : 'danger'" size="small">
              {{ row.status === '0' ? '正常' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="{ row }">
            <el-button type="text" @click="handleView(row)">查看</el-button>
            <el-button type="text" @click="handleEdit(row)">编辑</el-button>
            <el-button type="text" class="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <el-pagination
        v-show="total > 0"
        :current-page="queryParams.pageNum"
        :page-size="queryParams.pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
        style="margin-top: 16px; text-align: right"
      />
    </el-card>
  </div>
</template>

<script>
import { getAssetList, deleteAsset, exportAsset } from '../api';

export default {
  name: 'AssetList',
  
  data() {
    return {
      loading: false,
      tableData: [],
      total: 0,
      selectedIds: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyword: '',
        assetPackageName: '',
        lendingBank: '',
        status: '',
      },
    };
  },
  
  created() {
    this.loadData();
  },
  
  methods: {
    // 加载数据
    async loadData() {
      this.loading = true;
      try {
        const res = await getAssetList(this.queryParams);
        this.tableData = res.rows;
        this.total = res.total;
      } catch (error) {
        console.error('加载数据失败:', error);
      } finally {
        this.loading = false;
      }
    },
    
    // 查询
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.loadData();
    },
    
    // 重置
    resetQuery() {
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        keyword: '',
        assetPackageName: '',
        lendingBank: '',
        status: '',
      };
      this.loadData();
    },
    
    // 新建
    handleCreate() {
      this.$router.push('/asset/new');
    },
    
    // 查看
    handleView(row) {
      this.$router.push(`/asset/${row.npcId}`);
    },
    
    // 编辑
    handleEdit(row) {
      this.$router.push(`/asset/edit/${row.npcId}`);
    },
    
    // 删除
    async handleDelete(row) {
      try {
        await this.$confirm('确认删除该资产?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        });
        
        await deleteAsset([row.npcId]);
        this.$message.success('删除成功');
        this.loadData();
      } catch (error) {
        if (error !== 'cancel') {
          console.error('删除失败:', error);
        }
      }
    },
    
    // 批量删除
    async handleBatchDelete() {
      try {
        await this.$confirm(`确认删除选中的 ${this.selectedIds.length} 条资产?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        });
        
        await deleteAsset(this.selectedIds);
        this.$message.success('批量删除成功');
        this.loadData();
      } catch (error) {
        if (error !== 'cancel') {
          console.error('批量删除失败:', error);
        }
      }
    },
    
    // 导出
    async handleExport() {
      try {
        const blob = await exportAsset(this.queryParams);
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = url;
        link.download = `资产清单_${Date.now()}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.$message.success('导出成功');
      } catch (error) {
        console.error('导出失败:', error);
      }
    },
    
    // 选择变化
    handleSelectionChange(selection) {
      this.selectedIds = selection.map((item) => item.npcId);
    },
    
    // 分页大小变化
    handleSizeChange(size) {
      this.queryParams.pageSize = size;
      this.loadData();
    },
    
    // 页码变化
    handlePageChange(page) {
      this.queryParams.pageNum = page;
      this.loadData();
    },
    
    // 格式化数字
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
.asset-list {
  .search-form {
    margin-bottom: 16px;
  }
  
  .toolbar {
    margin-bottom: 16px;
    
    .danger {
      color: #f56c6c;
    }
  }
}
</style>
