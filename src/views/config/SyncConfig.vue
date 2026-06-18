<template>
  <div class="sync-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>同义词管理</span>
          <el-button type="primary" @click="showAddDialog"><el-icon><Plus /></el-icon> 新增同义词组</el-button>
        </div>
      </template>

      <el-alert type="info" :closable="false" style="margin-bottom: 16px">
        同义词组中的词汇在搜索时会互相扩展，提高匹配命中率。例如"怎么"和"如何"视为等价。
      </el-alert>

      <el-table :data="synonyms" stripe>
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="同义词组" min-width="400">
          <template #default="{ row }">
            <el-tag v-for="w in row.words" :key="w" size="small" style="margin: 2px 4px 2px 0">{{ w }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="usageCount" label="使用次数" width="100" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑同义词组' : '新增同义词组'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="同义词">
          <el-input v-model="wordsText" placeholder="用逗号分隔多个同义词，如：怎么,如何,怎样" />
          <span style="color: #909399; font-size: 12px">多个词之间用逗号分隔</span>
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
import { getSynonyms, createSynonym, updateSynonym, deleteSynonym } from '@/api/config'
import { ElMessage } from 'element-plus'

const synonyms = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: null, words: [] })
const wordsText = ref('')

async function loadData() { const res = await getSynonyms(); if (res.code === 200) synonyms.value = res.data.list }
function showAddDialog() { isEdit.value = false; form.value = { id: null, words: [] }; wordsText.value = ''; dialogVisible.value = true }
function showEditDialog(row) { isEdit.value = true; form.value = { ...row }; wordsText.value = row.words.join(', '); dialogVisible.value = true }

async function handleSubmit() {
  const words = wordsText.value.split(/[,，、\s]+/).filter(w => w.trim())
  if (words.length < 2) return ElMessage.warning('请输入至少2个同义词')
  form.value.words = words
  if (isEdit.value) { await updateSynonym(form.value); ElMessage.success('更新成功') }
  else { await createSynonym({ words }); ElMessage.success('创建成功') }
  dialogVisible.value = false; loadData()
}
async function handleDelete(id) { await deleteSynonym(id); ElMessage.success('删除成功'); loadData() }
onMounted(loadData)
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
