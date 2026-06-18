<template>
  <div class="batch-test-page">
    <el-card>
      <template #header><span>批量测试</span></template>
      <p style="color: #909399; margin-bottom: 16px">输入多个问题，批量测试问答引擎的匹配效果</p>

      <el-input v-model="questionsText" type="textarea" :rows="8" placeholder="每行输入一个问题，例如：&#10;如何连接智能灯泡到WiFi？&#10;智能灯泡支持调光吗？&#10;忘记密码如何开锁？" />

      <el-button type="primary" style="margin-top: 12px" @click="runBatchTest" :loading="testing">
        <el-icon><VideoPlay /></el-icon> 执行批量测试
      </el-button>

      <template v-if="batchResult">
        <el-divider>测试结果</el-divider>

        <el-row :gutter="20" style="margin-bottom: 16px">
          <el-col :span="6">
            <el-statistic title="测试总数" :value="batchResult.totalCount" />
          </el-col>
          <el-col :span="6">
            <el-statistic title="匹配成功" :value="batchResult.matchedCount" suffix="条">
              <template #suffix><span style="color: #67c23a">条</span></template>
            </el-statistic>
          </el-col>
          <el-col :span="6">
            <el-statistic title="匹配率" :value="batchResult.matchRate" suffix="%" />
          </el-col>
        </el-row>

        <el-table :data="batchResult.results" stripe>
          <el-table-column prop="question" label="测试问题" />
          <el-table-column label="匹配结果" width="100">
            <template #default="{ row }">
              <el-tag :type="row.matched ? 'success' : 'danger'" size="small">
                {{ row.matched ? '匹配' : '未匹配' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="匹配度" width="100">
            <template #default="{ row }">{{ (row.score * 100).toFixed(0) }}%</template>
          </el-table-column>
          <el-table-column label="耗时" width="80">
            <template #default="{ row }">{{ row.timeCost }}ms</template>
          </el-table-column>
        </el-table>
      </template>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { runBatchTest as apiRunBatchTest } from '@/api/test'

const questionsText = ref('如何连接智能灯泡到WiFi？\n智能灯泡支持调光吗？\n忘记密码如何开锁？\n手表如何测量心率？\n血压测量结果准确吗？')
const batchResult = ref(null)
const testing = ref(false)

async function runBatchTest() {
  const questions = questionsText.value.split('\n').filter(q => q.trim())
  if (questions.length === 0) return
  testing.value = true
  const res = await apiRunBatchTest({ questions })
  if (res.code === 200) batchResult.value = res.data
  testing.value = false
}
</script>
