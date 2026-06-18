<template>
  <div class="qa-edit-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑问答' : '新增问答' }}</span>
          <div>
            <el-button v-if="isEdit" @click="handleCopy"><el-icon><CopyDocument /></el-icon> 复制为新问题</el-button>
            <el-button @click="$router.back()">返回</el-button>
          </div>
        </div>
      </template>

      <el-form :model="form" label-width="100px" style="max-width: 800px">
        <el-form-item label="所属技能" required>
          <el-select v-model="form.skillId" placeholder="选择技能分类" style="width: 100%">
            <el-option v-for="s in skills" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>

        <el-form-item label="关联产品">
          <el-select v-model="form.productIds" multiple placeholder="选择关联的内置产品" style="width: 100%">
            <el-option label="IoT智能家居平台 v3.2" value="product_1" />
            <el-option label="IoT穿戴设备App v2.1" value="product_2" />
            <el-option label="车载导航系统 v4.0" value="product_3" />
            <el-option label="健康监测平台 v1.5" value="product_4" />
          </el-select>
          <span style="color: #909399; font-size: 12px">关联后该问答仅在对应产品中可见</span>
        </el-form-item>

        <el-form-item label="问题" required>
          <el-input v-model="form.question" type="textarea" :rows="3" placeholder="请输入问题内容" />
        </el-form-item>

        <el-form-item label="正则公式">
          <el-input v-model="form.regexFormula" placeholder="可选，例如 ^.*?(多少|几).*(价格|费用).*?$" />
          <span style="color: #909399; font-size: 12px">配置正则公式后，符合该规则的问题将命中此答案</span>
        </el-form-item>

        <el-form-item label="答案类型">
          <el-radio-group v-model="form.answerType">
            <el-radio value="text">纯文本</el-radio>
            <el-radio value="text_link">文本+链接</el-radio>
            <el-radio value="image">图片</el-radio>
            <el-radio value="video">视频</el-radio>
            <el-radio value="mixed">混合（文本+图片+视频）</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="答案内容" required>
          <el-input v-if="form.answerType === 'text' || form.answerType === 'text_link'" v-model="form.answer" type="textarea" :rows="8" placeholder="请输入答案内容" />

          <div v-if="form.answerType === 'image' || form.answerType === 'mixed'" class="answer-image-section">
            <el-input v-model="form.answer" type="textarea" :rows="4" placeholder="答案文本说明（可选）" style="margin-bottom: 8px" />
            <el-upload action="#" list-type="picture-card" :auto-upload="false" :limit="5">
              <el-icon :size="20"><Plus /></el-icon>
            </el-upload>
            <span style="color: #909399; font-size: 12px">最多上传5张图片，支持 JPG/PNG 格式</span>
          </div>

          <div v-if="form.answerType === 'video' || form.answerType === 'mixed'" class="answer-video-section" style="margin-top: 12px">
            <el-form-item label="视频URL" label-width="80px">
              <el-input v-model="form.videoUrl" placeholder="输入视频播放地址" />
            </el-form-item>
            <el-form-item label="视频封面" label-width="80px">
              <el-upload action="#" :auto-upload="false">
                <el-button size="small" type="primary">上传封面</el-button>
              </el-upload>
            </el-form-item>
          </div>
        </el-form-item>

        <!-- 多答案配置 -->
        <el-form-item label="多答案">
          <el-switch v-model="form.enableMultiAnswer" />
          <span style="color: #909399; font-size: 12px; margin-left: 8px">同一问题可配置多个答案，配合"答案随机返回"策略使用</span>
        </el-form-item>
        <template v-if="form.enableMultiAnswer">
          <el-table :data="form.answers" style="margin-top: 8px">
            <el-table-column type="index" label="#" width="50" />
            <el-table-column prop="content" label="答案内容" />
            <el-table-column label="权重" width="100">
              <template #default="{ row }">
                <el-input-number v-model="row.weight" :min="1" :max="100" size="small" />
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80">
              <template #default="{ $index }">
                <el-button size="small" link type="danger" @click="form.answers.splice($index, 1)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-button size="small" style="margin-top: 8px" @click="form.answers.push({ content: '', weight: 50 })">
            <el-icon><Plus /></el-icon> 添加答案
          </el-button>
        </template>

        <el-form-item label="问题标签">
          <el-select v-model="form.tags" multiple placeholder="选择标签" style="width: 100%">
            <el-option v-for="t in tags" :key="t.id" :label="t.name" :value="t.name" />
          </el-select>
        </el-form-item>

        <el-form-item label="素材引用">
          <el-select v-model="form.materialIds" multiple placeholder="引用第三方素材" style="width: 100%">
            <el-option label="产品介绍视频 intro.mp4" value="mat_1" />
            <el-option label="产品手册 PDF" value="mat_2" />
            <el-option label="操作演示 GIF" value="mat_3" />
            <el-option label="FAQ 图文文档" value="mat_4" />
          </el-select>
          <span style="color: #909399; font-size: 12px">答案可引用第三方素材接口返回的内容</span>
        </el-form-item>

        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="0">草稿</el-radio>
            <el-radio :value="1">已发布</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- Similar questions warning -->
        <el-alert
          v-if="similarQuestions.length > 0"
          title="发现相似问题"
          type="warning"
          :closable="false"
          style="margin-bottom: 16px"
        >
          <div v-for="sq in similarQuestions" :key="sq.id" style="margin-bottom: 4px">
            <span>问题: {{ sq.question }}</span>
            <el-tag size="small" type="warning" style="margin-left: 8px">相似度 {{ (sq.similarity * 100).toFixed(0) }}%</el-tag>
            <el-button size="small" link @click="$router.push(`/qa/edit/${sq.id}`)">查看</el-button>
          </div>
        </el-alert>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            {{ isEdit ? '保存修改' : '创建' }}
          </el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const skills = ref([
  { id: 11, name: '智能灯泡' }, { id: 12, name: '智能门锁' },
  { id: 13, name: '智能摄像头' }, { id: 21, name: '智能手表' },
  { id: 22, name: '智能耳机' }, { id: 31, name: '导航仪' },
  { id: 32, name: '行车记录仪' }, { id: 41, name: '智能血压计' }
])
const tags = ref([
  { id: 1, name: '连接问题' }, { id: 2, name: '故障排查' },
  { id: 3, name: '功能咨询' }, { id: 4, name: '产品参数' },
  { id: 5, name: '配置' }, { id: 6, name: '语音控制' }
])
const similarQuestions = ref([])
const submitting = ref(false)
const form = ref({
  skillId: null, productIds: [], question: '', regexFormula: '',
  answerType: 'text', answer: '', videoUrl: '',
  enableMultiAnswer: false, answers: [],
  tags: [], materialIds: [], status: 0
})

const isEdit = computed(() => !!route.params.id)

async function loadForm() {
  if (isEdit.value) {
    form.value = {
      ...form.value,
      skillId: 11, question: '如何连接智能灯泡到WiFi？',
      answer: '请先下载智能家居App，在设备页面点击"添加设备"，选择灯泡型号，按照提示长按灯泡开关3秒进入配对模式，然后在App中完成WiFi配置。',
      tags: ['连接问题', '配置'], status: 1
    }
  }
}

async function handleSubmit() {
  if (!form.value.question || !form.value.answer) return ElMessage.warning('请填写问题和答案')
  submitting.value = true
  await new Promise(r => setTimeout(r, 500))
  similarQuestions.value = [
    { id: 99, question: '灯泡怎么连WiFi？', similarity: 0.88 },
    { id: 98, question: '智能灯泡WiFi连接方法', similarity: 0.82 }
  ]
  submitting.value = false
  ElMessage.success(isEdit.value ? '修改成功' : '创建成功')
}

function handleCopy() {
  router.push('/qa/edit')
  ElMessage.info('已复制当前问题内容，请修改后保存为新问题')
}

onMounted(loadForm)
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.answer-image-section :deep(.el-upload--picture-card) { width: 80px; height: 80px; }
</style>
