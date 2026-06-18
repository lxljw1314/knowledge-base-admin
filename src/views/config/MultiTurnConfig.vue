<template>
  <div class="multiturn-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>多轮对话配置</span>
          <el-button type="primary" @click="showAddDialog"><el-icon><Plus /></el-icon> 新增规则</el-button>
        </div>
      </template>

      <el-alert type="info" :closable="false" style="margin-bottom: 16px">
        多轮对话配置用于支持上下文识别、实体识别、指代替换和连续问答。配置后系统可识别用户追问中的省略和指代。
      </el-alert>

      <el-table :data="rules" stripe>
        <el-table-column prop="name" label="规则名称" width="160" />
        <el-table-column prop="type" label="规则类型" width="140">
          <template #default="{ row }">
            <el-tag size="small" :type="typeColorMap[row.type]">{{ typeMap[row.type] }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="maxRounds" label="最大轮数" width="100" />
        <el-table-column label="启用" width="80">
          <template #default="{ row }">
            <el-switch v-model="row.enabled" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" link type="primary" @click="showEditDialog(row)">编辑</el-button>
            <el-popconfirm title="确定删除？" @confirm="handleDelete(row)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑规则' : '新增规则'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="规则名称">
          <el-input v-model="form.name" placeholder="规则名称" />
        </el-form-item>
        <el-form-item label="规则类型">
          <el-select v-model="form.type" style="width: 100%">
            <el-option label="分词规则" value="segment" />
            <el-option label="实体识别" value="entity" />
            <el-option label="指代替换" value="reference" />
            <el-option label="多轮问答" value="multi_round" />
          </el-select>
        </el-form-item>
        <el-form-item label="最大轮数">
          <el-input-number v-model="form.maxRounds" :min="1" :max="10" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>

        <!-- 实体识别专属 -->
        <template v-if="form.type === 'entity'">
          <el-form-item label="实体类型">
            <el-select v-model="form.entityTypes" multiple style="width: 100%">
              <el-option label="产品名称" value="product_name" />
              <el-option label="产品型号" value="product_model" />
              <el-option label="品牌" value="brand" />
              <el-option label="时间" value="time" />
              <el-option label="数字" value="number" />
              <el-option label="地点" value="location" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 指代替换专属 -->
        <template v-if="form.type === 'reference'">
          <el-form-item label="指代词列表">
            <el-input v-model="referenceWordsText" placeholder="用逗号分隔，如: 它,这个,那个,该,此" />
            <span style="color: #909399; font-size: 12px">用户使用的指代词，系统将自动替换为上文中的实体</span>
          </el-form-item>
        </template>

        <!-- 分词规则专属 -->
        <template v-if="form.type === 'segment'">
          <el-form-item label="自定义词典">
            <el-input v-model="form.customWords" type="textarea" :rows="3" placeholder="每行一个自定义词，如：&#10;智能灯泡&#10;IoT平台&#10;配网模式" />
          </el-form-item>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const rules = ref([
  { id: 1, name: '基础分词规则', type: 'segment', description: '使用Jieba分词，加载自定义产品词典', maxRounds: null, enabled: true, customWords: '智能灯泡\n智能门锁\n配网模式\nIoT平台', entityTypes: [], referenceWords: [] },
  { id: 2, name: '产品实体识别', type: 'entity', description: '识别产品名称、型号、品牌等实体', maxRounds: null, enabled: true, entityTypes: ['product_name', 'product_model', 'brand'], customWords: '', referenceWords: [] },
  { id: 3, name: '指代替换规则', type: 'reference', description: '将"它"、"这个"等指代词替换为上文字中的实体', maxRounds: null, enabled: true, entityTypes: [], customWords: '', referenceWords: ['它', '这个', '那个', '该', '此'] },
  { id: 4, name: '多轮对话保持', type: 'multi_round', description: '保留上文3轮对话上下文，用于追问场景理解', maxRounds: 3, enabled: true, entityTypes: [], customWords: '', referenceWords: [] },
  { id: 5, name: '连续问答', type: 'multi_round', description: '支持用户在不重复上下文的情况下连续追问', maxRounds: 5, enabled: false, entityTypes: [], customWords: '', referenceWords: [] }
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  name: '', type: 'segment', maxRounds: 3, description: '',
  customWords: '', entityTypes: [], referenceWords: []
})
const referenceWordsText = ref('')

const typeMap = { segment: '分词规则', entity: '实体识别', reference: '指代替换', multi_round: '多轮问答' }
const typeColorMap = { segment: 'primary', entity: 'success', reference: 'warning', multi_round: 'info' }

function showAddDialog() {
  isEdit.value = false
  form.value = { name: '', type: 'segment', maxRounds: 3, description: '', customWords: '', entityTypes: [], referenceWords: [] }
  referenceWordsText.value = ''
  dialogVisible.value = true
}

function showEditDialog(row) {
  isEdit.value = true
  form.value = { ...row }
  referenceWordsText.value = (row.referenceWords || []).join(', ')
  dialogVisible.value = true
}

function handleSubmit() {
  if (!form.value.name) return ElMessage.warning('请输入规则名称')
  if (form.value.type === 'reference') {
    form.value.referenceWords = referenceWordsText.value.split(/[,，、\s]+/).filter(w => w.trim())
  }
  if (isEdit.value) {
    const idx = rules.value.findIndex(r => r.id === form.value.id)
    if (idx >= 0) rules.value[idx] = { ...rules.value[idx], ...form.value }
    ElMessage.success('更新成功')
  } else {
    rules.value.push({ id: Date.now(), ...form.value })
    ElMessage.success('创建成功')
  }
  dialogVisible.value = false
}

function handleDelete(row) {
  const idx = rules.value.findIndex(r => r.id === row.id)
  if (idx >= 0) rules.value.splice(idx, 1)
  ElMessage.success('删除成功')
}
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
