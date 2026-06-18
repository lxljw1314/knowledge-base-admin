<template>
  <div class="import-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>批量导入问答数据</span>
          <el-button @click="downloadTemplate"><el-icon><Download /></el-icon> 下载模板</el-button>
        </div>
      </template>

      <el-steps :active="activeStep" style="margin-bottom: 24px">
        <el-step title="上传文件" description="选择Excel文件上传" />
        <el-step title="预览数据" description="确认导入内容" />
        <el-step title="导入完成" description="查看导入结果" />
      </el-steps>

      <!-- Step 1: Upload -->
      <div v-if="activeStep === 0" class="upload-area">
        <el-upload
          drag
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".xlsx,.xls,.csv"
        >
          <div class="upload-text">
            <el-icon :size="48"><UploadFilled /></el-icon>
            <p>拖拽文件到此处，或 <em>点击上传</em></p>
            <p style="color: #909399; font-size: 12px">支持 .xlsx, .xls, .csv 格式</p>
          </div>
        </el-upload>
      </div>

      <!-- Step 2: Preview -->
      <div v-if="activeStep === 1">
        <el-alert title="预览导入数据" type="info" :closable="false" style="margin-bottom: 16px" />
        <el-table :data="previewData" stripe max-height="400">
          <el-table-column prop="question" label="问题" />
          <el-table-column prop="answer" label="答案" />
          <el-table-column prop="tags" label="标签" width="150" />
          <el-table-column label="状态" width="80">
            <template #default><el-tag size="small" type="info">草稿</el-tag></template>
          </el-table-column>
        </el-table>
        <div style="margin-top: 16px; text-align: right">
          <el-button @click="activeStep = 0">上一步</el-button>
          <el-button type="primary" @click="doImport" :loading="importing">确认导入 ({{ previewData.length }} 条)</el-button>
        </div>
      </div>

      <!-- Step 3: Result -->
      <div v-if="activeStep === 2" style="text-align: center; padding: 40px">
        <el-icon :size="64" color="#67c23a"><CircleCheck /></el-icon>
        <h2 style="margin: 16px 0 8px">导入成功</h2>
        <p style="color: #909399">成功导入 <strong>{{ importResult }}</strong> 条问答数据</p>
        <el-button type="primary" style="margin-top: 20px" @click="$router.push('/qa/list')">查看数据</el-button>
        <el-button style="margin-top: 20px" @click="reset">继续导入</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { batchImportQA } from '@/api/qa'
import { ElMessage } from 'element-plus'

const activeStep = ref(0)
const previewData = ref([
  { question: '智能灯泡如何重置？', answer: '长按灯泡开关10秒，直到指示灯闪烁三次后松开。', tags: '配置,故障排查' },
  { question: '支持哪些WiFi频段？', answer: '仅支持2.4GHz WiFi，不支持5GHz频段。', tags: '连接问题,产品参数' },
  { question: '灯泡寿命是多久？', answer: '正常使用条件下，LED灯泡寿命约25000小时。', tags: '产品参数' },
  { question: '能否定时开关？', answer: '可以通过App设置定时开关任务，支持单次和循环模式。', tags: '功能咨询,配置' },
  { question: '最大功率是多少？', answer: '最大功耗9W，相当于传统60W白炽灯亮度。', tags: '产品参数' }
])
const importing = ref(false)
const importResult = ref(0)

function handleFileChange() {
  // Simulate file parsing
  activeStep.value = 1
}

async function doImport() {
  importing.value = true
  await batchImportQA({ items: previewData.value })
  importResult.value = previewData.value.length
  importing.value = false
  activeStep.value = 2
}

function reset() { activeStep.value = 0; previewData.value = [] }

function downloadTemplate() {
  ElMessage.info('Demo 环境：模板下载功能已模拟')
}
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.upload-area { text-align: center; padding: 40px; }
.upload-text .el-icon { color: #409eff; }
.upload-text p { margin: 8px 0 4px; font-size: 14px; }
</style>
