<template>
  <div class="version-page">
    <el-card>
      <template #header><span>版本对比</span></template>
      <p style="color: #909399; margin-bottom: 16px">选择两个发布版本，对比查看 QA 数据的变化</p>

      <el-form :model="form" inline>
        <el-form-item label="旧版本">
          <el-select v-model="form.oldVersion" placeholder="选择版本" style="width: 160px">
            <el-option v-for="v in versions" :key="v" :label="v" :value="v" />
          </el-select>
        </el-form-item>
        <el-form-item label="新版本">
          <el-select v-model="form.newVersion" placeholder="选择版本" style="width: 160px">
            <el-option v-for="v in versions" :key="v" :label="v" :value="v" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="compare" :loading="comparing">对比</el-button>
        </el-form-item>
      </el-form>

      <template v-if="diffResult">
        <el-divider>对比结果</el-divider>

        <el-row :gutter="20" style="margin-bottom: 16px">
          <el-col :span="8">
            <el-statistic title="新增" :value="diffResult.stats.added">
              <template #suffix><span style="color: #67c23a">条</span></template>
            </el-statistic>
          </el-col>
          <el-col :span="8">
            <el-statistic title="修改" :value="diffResult.stats.modified">
              <template #suffix><span style="color: #e6a23c">条</span></template>
            </el-statistic>
          </el-col>
          <el-col :span="8">
            <el-statistic title="删除" :value="diffResult.stats.removed">
              <template #suffix><span style="color: #f56c6c">条</span></template>
            </el-statistic>
          </el-col>
        </el-row>

        <el-tabs>
          <el-tab-pane label="新增 ({{ diffResult.added.length }})">
            <el-table :data="diffResult.added" stripe>
              <el-table-column prop="id" label="ID" width="60" />
              <el-table-column prop="question" label="问题" />
              <el-table-column label="类型" width="80">
                <template><el-tag type="success" size="small">新增</el-tag></template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="修改 ({{ diffResult.modified.length }})">
            <el-table :data="diffResult.modified" stripe>
              <el-table-column prop="id" label="ID" width="60" />
              <el-table-column prop="question" label="问题" />
              <el-table-column prop="change" label="变更内容" />
              <el-table-column label="类型" width="80">
                <template><el-tag type="warning" size="small">修改</el-tag></template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="删除 ({{ diffResult.removed.length }})">
            <el-table :data="diffResult.removed" stripe>
              <el-table-column prop="id" label="ID" width="60" />
              <el-table-column prop="question" label="问题" />
              <el-table-column label="类型" width="80">
                <template><el-tag type="danger" size="small">删除</el-tag></template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </template>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getVersionDiff } from '@/api/publish'

const versions = ref(['v1.0.0', 'v1.1.0', 'v1.2.0', 'v1.2.1', 'v1.3.0', 'v2.0.0'])
const form = ref({ oldVersion: 'v1.2.0', newVersion: 'v2.0.0' })
const diffResult = ref(null)
const comparing = ref(false)

async function compare() {
  comparing.value = true
  const res = await getVersionDiff(form.value)
  if (res.code === 200) diffResult.value = res.data
  comparing.value = false
}
</script>
