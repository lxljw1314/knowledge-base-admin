<template>
  <div class="algo-page">
    <el-card>
      <template #header><span>算法配置</span></template>
      <el-alert type="warning" :closable="false" style="margin-bottom: 20px">
        chat 算法和 hsqa 算法互斥，只能选择其中一个启用。关键词算法可与任一主算法共存。
      </el-alert>

      <el-form :model="form" label-width="160px" style="max-width: 700px">
        <el-divider content-position="left">主算法（互斥选择）</el-divider>

        <el-form-item label="算法选择">
          <el-radio-group v-model="form.mainAlgorithm">
            <el-radio value="chat">
              <span style="font-weight: bold">chat 算法</span>
              <span style="color: #909399; font-size: 12px; margin-left: 8px">基于上下文理解的对话式匹配</span>
            </el-radio>
            <el-radio value="hsqa">
              <span style="font-weight: bold">hsqa 算法</span>
              <span style="color: #909399; font-size: 12px; margin-left: 8px">基于语义相似度的问答匹配</span>
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item v-if="form.mainAlgorithm === 'chat'" label="chat 参数配置">
          <div style="width: 100%">
            <el-form-item label="置信度阈值" label-width="100px" style="margin-bottom: 12px">
              <el-slider v-model="form.chatConfidence" :min="0.5" :max="0.95" :step="0.01" show-input style="width: 300px" />
              <span style="color: #909399; font-size: 12px; margin-left: 12px">低于此值视为未匹配到答案</span>
            </el-form-item>
            <el-form-item label="上下文轮数" label-width="100px">
              <el-input-number v-model="form.chatContextRounds" :min="1" :max="10" />
              <span style="color: #909399; font-size: 12px; margin-left: 12px">保留的历史对话轮数，用于上下文理解</span>
            </el-form-item>
          </div>
        </el-form-item>

        <el-form-item v-if="form.mainAlgorithm === 'hsqa'" label="hsqa 参数配置">
          <div style="width: 100%">
            <el-form-item label="相似度阈值" label-width="100px" style="margin-bottom: 12px">
              <el-slider v-model="form.hsqaThreshold" :min="0.5" :max="0.95" :step="0.01" show-input style="width: 300px" />
              <span style="color: #909399; font-size: 12px; margin-left: 12px">语义相似度低于此值视为未匹配</span>
            </el-form-item>
            <el-form-item label="最大返回数" label-width="100px">
              <el-input-number v-model="form.hsqaMaxResults" :min="1" :max="20" />
              <span style="color: #909399; font-size: 12px; margin-left: 12px">单次匹配最多返回的候选答案数</span>
            </el-form-item>
          </div>
        </el-form-item>

        <el-divider content-position="left">关键词算法（可与主算法共存）</el-divider>

        <el-form-item label="启用关键词匹配">
          <el-switch v-model="form.enableKeyword" />
          <span style="color: #909399; font-size: 12px; margin-left: 8px">关键词算法与主算法配合使用，提升命中率</span>
        </el-form-item>

        <template v-if="form.enableKeyword">
          <el-form-item label="分词算法">
            <el-select v-model="form.keywordSegment" style="width: 240px">
              <el-option label="Jieba 分词" value="jieba" />
              <el-option label="HanLP 分词" value="hanlp" />
              <el-option label="IK 分词" value="ik" />
            </el-select>
          </el-form-item>
          <el-form-item label="关键词权重">
            <el-slider v-model="form.keywordWeight" :min="0" :max="1" :step="0.05" show-input style="width: 300px" />
            <span style="color: #909399; font-size: 12px; margin-left: 12px">关键词匹配在综合评分中的权重</span>
          </el-form-item>
        </template>

        <el-divider content-position="left">辅助能力</el-divider>

        <el-form-item label="同义词扩展">
          <el-switch v-model="form.enableSynonym" />
        </el-form-item>
        <el-form-item label="拼写纠错">
          <el-switch v-model="form.enableSpellCheck" />
        </el-form-item>
        <el-form-item label="实体识别">
          <el-switch v-model="form.enableEntity" />
          <span style="color: #909399; font-size: 12px; margin-left: 8px">识别问题中的产品名称、型号等实体</span>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSave" :loading="saving">保存配置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  mainAlgorithm: 'chat',
  chatConfidence: 0.75,
  chatContextRounds: 3,
  hsqaThreshold: 0.75,
  hsqaMaxResults: 5,
  enableKeyword: true,
  keywordSegment: 'jieba',
  keywordWeight: 0.3,
  enableSynonym: true,
  enableSpellCheck: true,
  enableEntity: true
})
const saving = ref(false)

async function handleSave() {
  saving.value = true
  await new Promise(r => setTimeout(r, 500))
  ElMessage.success('保存成功')
  saving.value = false
}

onMounted(() => {})
</script>
