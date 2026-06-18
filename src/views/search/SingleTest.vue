<template>
  <div class="single-test-page">
    <el-card>
      <template #header><span>单条测试</span></template>
      <p style="color: #909399; margin-bottom: 16px">
        输入一个问题，模拟问答引擎的匹配和返回过程
      </p>

      <el-input v-model="question" type="textarea" :rows="3" placeholder="请输入测试问题..." @keyup.enter.ctrl="runTest" />

      <el-button type="primary" style="margin-top: 12px" @click="runTest" :loading="testing">
        <el-icon><VideoPlay /></el-icon> 执行测试
      </el-button>

      <div v-if="result" style="margin-top: 24px">
        <el-divider>测试结果</el-divider>

        <el-descriptions :column="2" border>
          <el-descriptions-item label="匹配状态">
            <el-tag :type="result.status === 'matched' ? 'success' : 'warning'">
              {{ result.status === 'matched' ? '匹配成功' : '未匹配' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="匹配策略">
            <el-tag>{{ result.strategy || '语义匹配' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="匹配度">
            <el-progress :percentage="Math.round(result.score * 100)" :color="result.score >= 0.7 ? '#67c23a' : '#e6a23c'" :stroke-width="12" style="width: 200px" />
          </el-descriptions-item>
          <el-descriptions-item label="匹配问题" :span="2">{{ result.matchedQA || '无' }}</el-descriptions-item>
          <el-descriptions-item label="耗时">{{ result.timeCost || 120 }}ms</el-descriptions-item>
        </el-descriptions>

        <h4 style="margin: 20px 0 12px">返回答案</h4>
        <el-alert :type="result.status === 'matched' ? 'success' : 'warning'" :title="result.status === 'matched' ? '引擎返回答案' : '引擎未匹配到答案'" :description="result.answer" :closable="false" />

        <!-- 推荐反问（未完全命中时展示） -->
        <div v-if="!result.matched || result.status === 'no_match'" style="margin-top: 20px">
          <h4>推荐反问</h4>
          <el-alert type="info" :closable="false">
            <p style="margin-bottom: 8px">未完全匹配，以下为推荐问题：</p>
            <div v-for="r in recommendQuestions" :key="r.question" class="recommend-item">
              <el-button link type="primary" @click="question = r.question; runTest()">{{ r.question }}</el-button>
              <span style="color: #909399; font-size: 12px; margin-left: 8px">相关度 {{ r.relevance }}%</span>
            </div>
          </el-alert>
        </div>

        <!-- 多轮测试（chat 算法下展示上下文） -->
        <div v-if="result.contextRounds" style="margin-top: 20px">
          <h4>多轮上下文</h4>
          <el-timeline>
            <el-timeline-item v-for="(round, i) in result.contextRounds" :key="i" :timestamp="round.label" placement="top">
              <p><strong>问:</strong> {{ round.question }}</p>
              <p style="color: #909399"><strong>答:</strong> {{ round.answer }}</p>
            </el-timeline-item>
          </el-timeline>
        </div>

        <h4 style="margin: 20px 0 12px">候选结果</h4>
        <el-table :data="result.results" stripe>
          <el-table-column prop="question" label="候选问题" />
          <el-table-column label="相似度" width="120">
            <template #default="{ row }">
              <el-tag :type="row.score >= 0.7 ? 'success' : 'warning'">{{ (row.score * 100).toFixed(0) }}%</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { runSingleTest } from '@/api/test'

const route = useRoute()
const question = ref('')
const result = ref(null)
const testing = ref(false)
const recommendQuestions = ref([
  { question: '智能灯泡怎么连WiFi？', relevance: 88 },
  { question: '灯泡配网失败怎么办？', relevance: 72 },
  { question: '智能家居App如何使用？', relevance: 65 }
])

if (route.query.qaId) {
  question.value = '如何连接智能灯泡到WiFi？'
}

async function runTest() {
  if (!question.value.trim()) return
  testing.value = true
  const res = await runSingleTest({ question: question.value.trim() })
  if (res.code === 200) {
    result.value = {
      ...res.data,
      strategy: 'chat语义匹配',
      timeCost: 120 + Math.floor(Math.random() * 80),
      contextRounds: [
        { label: '第1轮', question: question.value, answer: res.data.answer?.slice(0, 30) + '...' },
        { label: '第2轮', question: '它支持调光吗？', answer: '是的，支持无极调光...' }
      ]
    }
  }
  testing.value = false
}
</script>

<style scoped>
.recommend-item {
  display: flex;
  align-items: center;
  padding: 4px 0;
  border-bottom: 1px dashed #ebeef5;
}
.recommend-item:last-child { border-bottom: none; }
</style>
