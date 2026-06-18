<template>
  <div class="log-page">
    <el-card>
      <template #header><span>操作日志</span></template>

      <div class="filter-bar">
        <el-select v-model="filterAction" placeholder="全部操作类型" clearable style="width: 140px">
          <el-option v-for="a in actions" :key="a" :label="a" :value="a" />
        </el-select>
        <el-input v-model="filterUser" placeholder="操作人" clearable style="width: 140px" />
        <el-button type="primary" @click="loadData">查询</el-button>
      </div>

      <el-table :data="logs" stripe style="margin-top: 16px">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="user" label="操作人" width="100" />
        <el-table-column prop="action" label="操作类型" width="100">
          <template #default="{ row }">
            <el-tag size="small" :type="actionTypeMap[row.action]">{{ row.action }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="target" label="操作对象" width="120" />
        <el-table-column prop="detail" label="操作详情" />
        <el-table-column prop="ip" label="IP 地址" width="140" />
        <el-table-column prop="createdAt" label="时间" width="170" />
      </el-table>

      <el-pagination
        v-model:current-page="page"
        :total="total"
        :page-size="10"
        layout="total, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getLogs, getLogActions } from '@/api/log'

const logs = ref([])
const actions = ref([])
const page = ref(1)
const total = ref(0)
const filterAction = ref('')
const filterUser = ref('')
const actionTypeMap = { '新增': 'success', '修改': 'primary', '删除': 'danger', '发布': '', '撤回': 'warning', '导入': 'success', '配置': 'info', '同步': '' }

async function loadData() {
  const res = await getLogs({ page: page.value, pageSize: 10, action: filterAction.value, user: filterUser.value })
  if (res.code === 200) { logs.value = res.data.list; total.value = res.data.total }
}

onMounted(async () => {
  const res = await getLogActions()
  if (res.code === 200) actions.value = res.data
  loadData()
})
</script>

<style scoped>
.filter-bar { display: flex; gap: 12px; align-items: center; }
</style>
