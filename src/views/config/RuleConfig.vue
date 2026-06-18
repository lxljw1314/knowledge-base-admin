<template>
  <div class="rule-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>规则配置</span>
          <el-button type="primary" @click="showAddDialog"><el-icon><Plus /></el-icon> 新增规则</el-button>
        </div>
      </template>
      <el-table :data="rules" stripe>
        <el-table-column prop="name" label="规则名称" width="180" />
        <el-table-column prop="type" label="规则类型" width="120">
          <template #default="{ row }">
            <el-tag size="small">{{ typeMap[row.type] || row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="value" label="规则值" />
        <el-table-column prop="description" label="说明" />
        <el-table-column label="启用" width="80">
          <template #default="{ row }">
            <el-switch v-model="row.enabled" size="small" @change="handleToggle(row)" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" link type="primary" @click="showEditDialog(row)">编辑</el-button>
            <el-popconfirm title="确定删除？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑规则' : '新增规则'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="规则名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="规则类型">
          <el-select v-model="form.type" style="width: 100%">
            <el-option label="时间范围" value="time_range" />
            <el-option label="可见范围" value="visibility" />
            <el-option label="定时生效" value="scheduled" />
          </el-select>
        </el-form-item>
        <el-form-item label="规则值">
          <el-input v-model="form.value" placeholder="如 09:00-18:00" />
        </el-form-item>
        <el-form-item label="说明">
          <el-input v-model="form.description" type="textarea" :rows="2" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getRules, createRule, updateRule, deleteRule } from '@/api/config'
import { ElMessage } from 'element-plus'

const rules = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ name: '', type: 'time_range', value: '', description: '', enabled: true })
const typeMap = { time_range: '时间范围', visibility: '可见范围', scheduled: '定时生效' }

async function loadData() { const res = await getRules(); if (res.code === 200) rules.value = res.data.list }
function showAddDialog() { isEdit.value = false; form.value = { name: '', type: 'time_range', value: '', description: '', enabled: true }; dialogVisible.value = true }
function showEditDialog(row) { isEdit.value = true; form.value = { ...row }; dialogVisible.value = true }
async function handleSubmit() { if (isEdit.value) { await updateRule(form.value); ElMessage.success('更新成功') } else { await createRule(form.value); ElMessage.success('创建成功') }; dialogVisible.value = false; loadData() }
async function handleToggle(row) { await updateRule({ id: row.id, enabled: row.enabled }) }
async function handleDelete(id) { await deleteRule(id); ElMessage.success('删除成功'); loadData() }
onMounted(loadData)
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
