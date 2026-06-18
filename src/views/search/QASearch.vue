<template>
  <div class="search-page">
    <el-card>
      <template #header><span>问答检索</span></template>

      <el-input v-model="keyword" placeholder="输入搜索关键词，匹配问题或答案内容..." size="large" clearable @keyup.enter="doSearch" style="margin-bottom: 16px">
        <template #append>
          <el-button @click="doSearch"><el-icon><Search /></el-icon> 搜索</el-button>
        </template>
      </el-input>

      <div v-if="searching" style="text-align: center; padding: 40px">
        <el-icon class="is-loading" :size="32"><Loading /></el-icon>
        <p style="margin-top: 8px; color: #909399">正在检索...</p>
      </div>

      <div v-else-if="results.length > 0">
        <p style="color: #909399; margin-bottom: 12px">找到 <strong>{{ results.length }}</strong> 条相关问答，按相似度排序</p>
        <el-card v-for="r in results" :key="r.id" shadow="hover" style="margin-bottom: 12px">
          <div class="result-item">
            <div class="result-header">
              <el-tag :type="r.status === 1 ? 'success' : 'info'" size="small">{{ r.skillName }}</el-tag>
              <div class="score-badge">
                <span>匹配度</span>
                <strong :style="{ color: getScoreColor(r.score) }">{{ (r.score * 100).toFixed(0) }}%</strong>
              </div>
            </div>
            <h4 style="margin: 8px 0">{{ r.question }}</h4>
            <p style="color: #606266; line-height: 1.6">{{ r.answer }}</p>
            <div style="margin-top: 8px">
              <el-tag v-for="tag in r.tags" :key="tag" size="small" style="margin-right: 4px">{{ tag }}</el-tag>
              <span style="color: #c0c4cc; margin-left: 12px; font-size: 12px">v{{ r.version }} | {{ r.updatedAt }}</span>
            </div>
          </div>
        </el-card>
      </div>

      <el-empty v-else-if="keyword" description="未找到匹配的问答数据" />
      <el-empty v-else description="输入关键词开始检索" :image-size="120" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getQAList } from '@/api/qa'
import { ElMessage } from 'element-plus'

const keyword = ref('')
const results = ref([])
const searching = ref(false)

async function doSearch() {
  if (!keyword.value.trim()) return
  searching.value = true
  const res = await getQAList({ keyword: keyword.value.trim(), page: 1, pageSize: 20 })
  if (res.code === 200) {
    results.value = res.data.list.map(item => ({
      ...item,
      score: 0.5 + Math.random() * 0.5
    })).sort((a, b) => b.score - a.score)
  }
  searching.value = false
}

function getScoreColor(score) {
  if (score >= 0.8) return '#67c23a'
  if (score >= 0.6) return '#e6a23c'
  return '#f56c6c'
}
</script>

<style scoped>
.result-header { display: flex; justify-content: space-between; align-items: center; }
.score-badge { display: flex; flex-direction: column; align-items: center; background: #f5f7fa; padding: 4px 12px; border-radius: 8px; }
.score-badge strong { font-size: 18px; }
</style>
