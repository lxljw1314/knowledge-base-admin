<template>
  <div class="skill-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>技能分类管理</span>
          <el-button type="primary" @click="showAddDialog">
            <el-icon><Plus /></el-icon> 新增技能
          </el-button>
        </div>
      </template>

      <el-tree
        :data="treeData"
        :props="{ children: 'children', label: 'name' }"
        node-key="id"
        default-expand-all
        :expand-on-click-node="false"
      >
        <template #default="{ node, data }">
          <div class="tree-node">
            <span class="tree-label">{{ node.label }}</span>
            <span class="tree-count">QA: {{ data.qaCount }} 条</span>
            <el-tag v-if="data.status === 1" size="small" type="success" style="margin-left: 8px">启用</el-tag>
            <el-tag v-else size="small" type="info" style="margin-left: 8px">停用</el-tag>
            <div class="tree-actions">
              <el-button size="small" link type="primary" @click="showEditDialog(data)">编辑</el-button>
              <el-button size="small" link type="success" @click="showAddChildDialog(data)">添加子分类</el-button>
              <el-popconfirm
                title="确定删除此技能分类？"
                @confirm="handleDelete(data.id)"
              >
                <template #reference>
                  <el-button size="small" link type="danger">删除</el-button>
                </template>
              </el-popconfirm>
            </div>
          </div>
        </template>
      </el-tree>
    </el-card>

    <!-- Add/Edit Dialog -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑技能' : '新增技能'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="技能名称">
          <el-input v-model="form.name" placeholder="请输入技能名称" />
        </el-form-item>
        <el-form-item label="上级分类" v-if="!form.parentId">
          <el-select v-model="form.parentId" placeholder="无（作为一级分类）" clearable style="width: 100%">
            <el-option label="无（作为一级分类）" :value="null" />
            <el-option v-for="s in topLevelSkills" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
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
import { ref, computed, onMounted } from 'vue'
import { getSkillList, createSkill, updateSkill, deleteSkill } from '@/api/skill'
import { ElMessage } from 'element-plus'

const treeData = ref([])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: null, name: '', parentId: null, sort: 0, status: 1 })

const topLevelSkills = computed(() => treeData.value.filter(s => !s.parentId))

async function loadData() {
  const res = await getSkillList()
  if (res.code === 200) treeData.value = res.data.list
}

function showAddDialog() {
  isEdit.value = false
  form.value = { id: null, name: '', parentId: null, sort: 0, status: 1 }
  dialogVisible.value = true
}

function showEditDialog(data) {
  isEdit.value = true
  form.value = { ...data }
  dialogVisible.value = true
}

function showAddChildDialog(parent) {
  isEdit.value = false
  form.value = { id: null, name: '', parentId: parent.id, sort: 0, status: 1 }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!form.value.name) return ElMessage.warning('请输入技能名称')
  if (isEdit.value) {
    await updateSkill(form.value)
    ElMessage.success('更新成功')
  } else {
    await createSkill(form.value)
    ElMessage.success('创建成功')
  }
  dialogVisible.value = false
  loadData()
}

async function handleDelete(id) {
  await deleteSkill(id)
  ElMessage.success('删除成功')
  loadData()
}

onMounted(loadData)
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
}
.tree-label { font-weight: 500; font-size: 15px; }
.tree-count { color: #909399; font-size: 13px; }
.tree-actions { margin-left: auto; }
</style>
