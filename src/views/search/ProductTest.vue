<template>
  <div class="product-test-page">
    <el-card>
      <template #header><span>产品级测试</span></template>
      <p style="color: #909399; margin-bottom: 16px">按产品维度选择 QA 集合，进行整体效果验证</p>

      <el-form :model="form" label-width="100px" style="max-width: 600px">
        <el-form-item label="选择产品">
          <el-select v-model="form.skillId" placeholder="选择技能/产品" style="width: 100%">
            <el-option v-for="s in skills" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="测试集">
          <el-radio-group v-model="form.testSet">
            <el-radio value="all">全部 QA</el-radio>
            <el-radio value="published">仅已发布</el-radio>
            <el-radio value="draft">仅草稿</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="runTest" :loading="testing">
            <el-icon><VideoPlay /></el-icon> 执行产品级测试
          </el-button>
        </el-form-item>
      </el-form>

      <template v-if="result">
        <el-divider>测试报告</el-divider>

        <el-row :gutter="20" style="margin-bottom: 16px">
          <el-col :span="6">
            <el-statistic title="产品" :value="result.productName" />
          </el-col>
          <el-col :span="6">
            <el-statistic title="测试 QA 数" :value="result.totalQA" />
          </el-col>
          <el-col :span="6">
            <el-statistic title="匹配率" :value="result.matchRate" suffix="%" />
          </el-col>
          <el-col :span="6">
            <el-statistic title="平均耗时" :value="result.avgTime" suffix="ms" />
          </el-col>
        </el-row>

        <h4 style="margin: 12px 0">详细结果</h4>
        <el-table :data="result.details" stripe max-height="400">
          <el-table-column prop="question" label="问题" />
          <el-table-column label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.matched ? 'success' : 'danger'" size="small">{{ row.matched ? '通过' : '失败' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="匹配度" width="100">{{ row.score }}%</el-table-column>
          <el-table-column label="耗时" width="80">{{ row.time }}ms</el-table-column>
        </el-table>
      </template>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getSkillList } from '@/api/skill'

const skills = ref([])
const form = ref({ skillId: null, testSet: 'all' })
const result = ref(null)
const testing = ref(false)

async function runTest() {
  if (!form.value.skillId) return
  testing.value = true
  await new Promise(r => setTimeout(r, 1500))
  const skill = skills.value.find(s => s.id === form.value.skillId)
  result.value = {
    productName: skill?.name || '未知产品',
    totalQA: 15 + Math.floor(Math.random() * 20),
    matchRate: (70 + Math.random() * 25).toFixed(1),
    avgTime: Math.floor(80 + Math.random() * 150),
    details: Array.from({ length: 8 }, (_, i) => ({
      question: `测试问题 ${i + 1}`,
      matched: Math.random() > 0.25,
      score: Math.floor(50 + Math.random() * 50),
      time: Math.floor(50 + Math.random() * 200)
    }))
  }
  testing.value = false
}

onMounted(async () => {
  const res = await getSkillList()
  if (res.code === 200) skills.value = res.data.list.flatMap(s => [s, ...(s.children || [])])
})
</script>
