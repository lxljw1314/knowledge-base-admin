<template>
  <div class="strategy-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问答策略配置</span>
          <el-button type="primary" @click="showAddDialog"><el-icon><Plus /></el-icon> 新增策略</el-button>
        </div>
      </template>

      <el-alert type="info" :closable="false" style="margin-bottom: 16px">
        策略按优先级从上到下执行，匹配成功后不再继续执行后续策略。请合理设置优先级顺序。
      </el-alert>

      <el-table :data="strategies" stripe>
        <el-table-column prop="priority" label="优先级" width="80">
          <template #default="{ row }">
            <el-tag :type="row.priority <= 2 ? 'danger' : 'primary'">{{ row.priority }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="策略名称" width="160" />
        <el-table-column prop="type" label="匹配类型" width="140">
          <template #default="{ row }">
            <el-tag size="small" :type="typeColorMap[row.type]">{{ typeMap[row.type] || row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
        <el-table-column label="启用" width="80">
          <template #default="{ row }">
            <el-switch v-model="row.enabled" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" link type="primary" @click="showEditDialog(row)">编辑</el-button>
            <el-popconfirm v-if="row.type !== 'fallback'" title="确定删除？" @confirm="handleDelete(row)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑策略' : '新增策略'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="策略名称">
          <el-input v-model="form.name" placeholder="策略名称" />
        </el-form-item>
        <el-form-item label="匹配类型">
          <el-select v-model="form.type" style="width: 100%">
            <el-option label="精确匹配" value="exact" />
            <el-option label="正则匹配" value="regex" />
            <el-option label="语义相似度匹配" value="semantic" />
            <el-option label="关键词匹配" value="keyword" />
            <el-option label="答案随机返回" value="random" />
            <el-option label="泛化学习" value="generalization" />
            <el-option label="兜底回复" value="fallback" />
          </el-select>
        </el-form-item>
        <el-form-item label="优先级">
          <el-input-number v-model="form.priority" :min="1" :max="99" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="2" />
        </el-form-item>

        <!-- 正则匹配专属 -->
        <template v-if="form.type === 'regex'">
          <el-form-item label="正则表达式">
            <el-input v-model="form.regexPattern" placeholder="例: ^.*?(多少|几).*(价格|费用).*?$" />
          </el-form-item>
          <el-form-item label="忽略大小写">
            <el-switch v-model="form.regexIgnoreCase" />
          </el-form-item>
        </template>

        <!-- 语义匹配专属 -->
        <template v-if="form.type === 'semantic'">
          <el-form-item label="相似度阈值">
            <el-slider v-model="form.threshold" :min="0.5" :max="0.95" :step="0.05" show-input />
          </el-form-item>
        </template>

        <!-- 答案随机返回专属 -->
        <template v-if="form.type === 'random'">
          <el-form-item label="随机范围">
            <el-radio-group v-model="form.randomScope">
              <el-radio value="same_question">同一问题的多个答案</el-radio>
              <el-radio value="cross_question">相似问题间随机</el-radio>
            </el-radio-group>
          </el-form-item>
        </template>

        <!-- 泛化学习专属 -->
        <template v-if="form.type === 'generalization'">
          <el-form-item label="自动学习">
            <el-switch v-model="form.autoLearn" />
            <span style="color: #909399; font-size: 12px; margin-left: 8px">自动从未命中的问题中学习生成相似问法</span>
          </el-form-item>
          <el-form-item label="学习阈值" v-if="form.autoLearn">
            <el-slider v-model="form.learnThreshold" :min="0.5" :max="0.95" :step="0.05" show-input />
            <span style="color: #909399; font-size: 12px">相似度高于此值时自动生成相似问法</span>
          </el-form-item>
          <el-form-item label="人工审核">
            <el-switch v-model="form.manualReview" />
            <span style="color: #909399; font-size: 12px; margin-left: 8px">自动学习的结果需人工审核后才生效</span>
          </el-form-item>
        </template>

        <!-- 兜底回复专属 -->
        <template v-if="form.type === 'fallback'">
          <el-form-item label="兜底内容">
            <el-input v-model="form.content" type="textarea" :rows="3" />
          </el-form-item>
          <el-form-item label="推荐反问">
            <el-switch v-model="form.enableRecommend" />
            <span style="color: #909399; font-size: 12px; margin-left: 8px">兜底时返回推荐问题列表供用户选择</span>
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
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const strategies = ref([
  { id: 1, name: '精确匹配优先', type: 'exact', priority: 1, description: '当用户问题与标准问题完全一致时优先返回', enabled: true },
  { id: 2, name: '正则公式匹配', type: 'regex', priority: 2, description: '用户问题符合正则表达式时返回对应答案', enabled: true, regexPattern: '^.*?(多少|几).*(价格|费用).*?$', regexIgnoreCase: true },
  { id: 3, name: '语义相似度匹配', type: 'semantic', priority: 3, description: '基于算法(chat/hsqa)进行语义相似度匹配', enabled: true, threshold: 0.75 },
  { id: 4, name: '关键词匹配', type: 'keyword', priority: 4, description: '提取关键词进行模糊匹配', enabled: true },
  { id: 5, name: '答案随机返回', type: 'random', priority: 5, description: '同一问题配置了多个答案时随机返回一个', enabled: false, randomScope: 'same_question' },
  { id: 6, name: '泛化学习策略', type: 'generalization', priority: 6, description: '自动学习未命中问题生成相似问法', enabled: false, autoLearn: true, learnThreshold: 0.8, manualReview: true },
  { id: 7, name: '兜底回复', type: 'fallback', priority: 99, description: '未匹配到任何答案时的默认回复', enabled: true, content: '抱歉，我暂时没有找到相关答案，请稍后再试或联系人工客服。', enableRecommend: true }
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  name: '', type: 'exact', priority: 10, description: '',
  regexPattern: '', regexIgnoreCase: true,
  threshold: 0.75, randomScope: 'same_question',
  autoLearn: true, learnThreshold: 0.8, manualReview: true,
  content: '', enableRecommend: false, enabled: true
})

const typeMap = { exact: '精确匹配', regex: '正则匹配', semantic: '语义匹配', keyword: '关键词', random: '随机返回', generalization: '泛化学习', fallback: '兜底回复' }
const typeColorMap = { exact: 'success', regex: 'warning', semantic: 'primary', keyword: 'info', random: 'danger', generalization: '', fallback: 'info' }

function showAddDialog() {
  isEdit.value = false
  form.value = { name: '', type: 'exact', priority: 10, description: '', regexPattern: '', regexIgnoreCase: true, threshold: 0.75, randomScope: 'same_question', autoLearn: true, learnThreshold: 0.8, manualReview: true, content: '', enableRecommend: false, enabled: true }
  dialogVisible.value = true
}

function showEditDialog(row) {
  isEdit.value = true
  form.value = { ...row }
  dialogVisible.value = true
}

function handleSubmit() {
  if (!form.value.name) return ElMessage.warning('请输入策略名称')
  if (isEdit.value) {
    const idx = strategies.value.findIndex(s => s.id === form.value.id)
    if (idx >= 0) strategies.value[idx] = { ...strategies.value[idx], ...form.value }
    ElMessage.success('更新成功')
  } else {
    strategies.value.push({ id: Date.now(), ...form.value })
    ElMessage.success('创建成功')
  }
  strategies.value.sort((a, b) => a.priority - b.priority)
  dialogVisible.value = false
}

function handleDelete(row) {
  const idx = strategies.value.findIndex(s => s.id === row.id)
  if (idx >= 0) strategies.value.splice(idx, 1)
  ElMessage.success('删除成功')
}
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
