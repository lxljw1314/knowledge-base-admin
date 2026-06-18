<template>
  <div class="qa-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问答数据管理</span>
          <div>
            <el-button type="success" @click="$router.push('/qa/import')">
              <el-icon><Upload /></el-icon> 批量导入
            </el-button>
            <el-button type="primary" @click="$router.push('/qa/edit')">
              <el-icon><Plus /></el-icon> 新增问答
            </el-button>
          </div>
        </div>
      </template>

      <!-- Filters -->
      <div class="filter-bar">
        <el-select v-model="filters.skillId" placeholder="全部技能" clearable style="width: 180px">
          <el-option v-for="s in skills" :key="s.id" :label="s.name" :value="s.id" />
        </el-select>
        <el-select v-model="filters.status" placeholder="全部状态" clearable style="width: 140px">
          <el-option label="已发布" :value="1" />
          <el-option label="草稿" :value="0" />
          <el-option label="已删除" :value="2" />
        </el-select>
        <el-input v-model="filters.keyword" placeholder="搜索问题或答案" clearable style="width: 240px" @keyup.enter="loadData">
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
        <el-button type="primary" @click="loadData">查询</el-button>
      </div>

      <!-- Table -->
      <el-table :data="tableData" v-loading="loading" stripe style="margin-top: 16px">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="skillName" label="技能" width="120" />
        <el-table-column prop="question" label="问题" min-width="250" />
        <el-table-column label="标签" width="180">
          <template #default="{ row }">
            <el-tag v-for="tag in row.tags" :key="tag" size="small" style="margin: 2px">{{ tag }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag v-if="row.status === 1" type="success" size="small">已发布</el-tag>
            <el-tag v-else-if="row.status === 0" type="info" size="small">草稿</el-tag>
            <el-tag v-else type="danger" size="small">已删除</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="版本" width="70">
          <template #default="{ row }">v{{ row.version }}</template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button size="small" link type="primary" @click="$router.push(`/qa/edit/${row.id}`)">编辑</el-button>
            <el-button size="small" link type="success" @click="handleTest(row)">测试</el-button>
            <el-popconfirm title="确定删除？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <!-- Pagination -->
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="loadData"
        @size-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getQAList, deleteQA } from '@/api/qa'
import { getSkillList } from '@/api/skill'
import { ElMessage } from 'element-plus'

const router = useRouter()
const tableData = ref([])
const skills = ref([])
const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const filters = ref({ skillId: '', status: '', keyword: '' })

async function loadData() {
  loading.value = true
  const res = await getQAList({
    ...filters.value,
    page: page.value,
    pageSize: pageSize.value
  })
  if (res.code === 200) {
    tableData.value = res.data.list
    total.value = res.data.total
  }
  loading.value = false
}

function handleTest(row) {
  router.push({ path: '/test/single', query: { qaId: row.id } })
}

async function handleDelete(id) {
  await deleteQA(id)
  ElMessage.success('删除成功')
  loadData()
}

onMounted(async () => {
  const res = await getSkillList()
  if (res.code === 200) {
    skills.value = res.data.list.flatMap(s => [s, ...(s.children || [])])
  }
  loadData()
})
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.filter-bar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
</style>
