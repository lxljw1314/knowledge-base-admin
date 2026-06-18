<template>
  <div class="publish-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>发布管理</span>
          <el-button type="primary" @click="showPublishDialog"><el-icon><Upload /></el-icon> 新建发布</el-button>
        </div>
      </template>

      <el-table :data="publishList" stripe>
        <el-table-column prop="version" label="版本" width="100">
          <template #default="{ row }">
            <el-tag type="primary">{{ row.version }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="skillName" label="发布范围" width="120" />
        <el-table-column prop="qaCount" label="QA 数量" width="100" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.status === 1" type="success">已发布</el-tag>
            <el-tag v-else-if="row.status === 0" type="info">草稿</el-tag>
            <el-tag v-else type="danger">已撤回</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="effectiveRule" label="生效规则" width="180" />
        <el-table-column prop="notes" label="备注" />
        <el-table-column prop="publishedAt" label="发布时间" width="170" />
        <el-table-column prop="publishedBy" label="操作人" width="100" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === 0" size="small" link type="success" @click="handlePublish(row)">发布</el-button>
            <el-button v-if="row.status === 1" size="small" link type="warning" @click="handleRevoke(row)">撤回</el-button>
            <el-button size="small" link type="primary" @click="handleDiff(row)">版本对比</el-button>
            <el-popconfirm v-if="row.status === 0" title="确定删除？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- Publish Dialog -->
    <el-dialog v-model="dialogVisible" title="新建发布" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="发布范围">
          <el-select v-model="form.skillName" placeholder="选择范围" style="width: 100%">
            <el-option label="全部" value="全部" />
            <el-option label="智能灯泡" value="智能灯泡" />
            <el-option label="智能门锁" value="智能门锁" />
            <el-option label="智能手表" value="智能手表" />
          </el-select>
        </el-form-item>
        <el-form-item label="生效规则">
          <el-radio-group v-model="form.effectiveRule">
            <el-radio value="立即生效">立即生效</el-radio>
            <el-radio value="定时生效">定时生效</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.notes" type="textarea" :rows="3" placeholder="发布说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleCreatePublish">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPublishList, createPublish, updatePublish, deletePublish } from '@/api/publish'
import { ElMessage } from 'element-plus'

const publishList = ref([])
const dialogVisible = ref(false)
const form = ref({ skillName: '全部', effectiveRule: '立即生效', notes: '' })

async function loadData() {
  const res = await getPublishList()
  if (res.code === 200) publishList.value = res.data.list
}

function showPublishDialog() { form.value = { skillName: '全部', effectiveRule: '立即生效', notes: '' }; dialogVisible.value = true }

async function handlePublish(row) {
  await updatePublish({ id: row.id, action: 'publish', status: 1 })
  ElMessage.success('发布成功')
  loadData()
}

async function handleRevoke(row) {
  await updatePublish({ id: row.id, action: 'revoke', status: 2 })
  ElMessage.success('已撤回')
  loadData()
}

async function handleCreatePublish() {
  await createPublish(form.value)
  ElMessage.success('创建成功')
  dialogVisible.value = false
  loadData()
}

async function handleDelete(id) {
  await deletePublish(id)
  ElMessage.success('删除成功')
  loadData()
}

function handleDiff(row) {
  ElMessage.info('Demo 环境：版本对比功能请在"版本对比"页面使用')
}

onMounted(loadData)
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
