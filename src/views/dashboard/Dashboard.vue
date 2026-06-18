<template>
  <div class="dashboard">
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :span="6" v-for="card in cards" :key="card.title">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" :style="{ background: card.color }">
              <el-icon :size="28"><component :is="card.icon" /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ card.value }}</div>
              <div class="stat-label">{{ card.title }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="14">
        <el-card>
          <template #header>各技能 QA 数量</template>
          <div v-for="item in skillStats" :key="item.name" class="skill-bar">
            <div class="bar-label">
              <span>{{ item.name }}</span>
              <span>{{ item.count }} 条</span>
            </div>
            <el-progress :percentage="item.percentage" :color="item.color" />
          </div>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card>
          <template #header>发布状态</template>
          <div style="padding: 10px 0">
            <div v-for="s in publishStatus" :key="s.label" class="status-row">
              <el-tag :type="s.type" size="large">{{ s.label }}</el-tag>
              <span class="status-count">{{ s.count }} 个版本</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px">
      <template #header>最近操作</template>
      <el-timeline>
        <el-timeline-item
          v-for="log in recentLogs"
          :key="log.id"
          :timestamp="log.createdAt"
          placement="top"
        >
          <el-card>
            <p><strong>{{ log.user }}</strong> {{ log.action }} - {{ log.target }}</p>
            <p style="color: #909399; font-size: 13px">{{ log.detail }}</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Odometer, ChatDotRound, Upload, Grid } from '@element-plus/icons-vue'

const cards = ref([
  { title: '技能分类', value: 12, icon: 'Grid', color: '#409eff' },
  { title: 'QA 总数', value: 120, icon: 'ChatDotRound', color: '#67c23a' },
  { title: '已发布版本', value: 6, icon: 'Upload', color: '#e6a23c' },
  { title: '待发布', value: 3, icon: 'Odometer', color: '#f56c6c' }
])

const skillStats = ref([
  { name: '智能灯泡', count: 15, percentage: 80, color: '#409eff' },
  { name: '智能门锁', count: 18, percentage: 95, color: '#67c23a' },
  { name: '智能摄像头', count: 12, percentage: 65, color: '#e6a23c' },
  { name: '智能手表', count: 20, percentage: 100, color: '#f56c6c' },
  { name: '智能耳机', count: 12, percentage: 65, color: '#909399' },
  { name: '导航仪', count: 16, percentage: 85, color: '#409eff' },
  { name: '行车记录仪', count: 12, percentage: 65, color: '#67c23a' },
  { name: '健康设备', count: 15, percentage: 80, color: '#e6a23c' }
])

const publishStatus = ref([
  { label: '已发布', count: 5, type: 'success' },
  { label: '草稿', count: 1, type: 'info' },
  { label: '已撤回', count: 1, type: 'danger' }
])

const recentLogs = ref([
  { id: 10, user: '李四', action: '新增', target: '同义词组', detail: '新增同义词组：连不上/连接失败/断开', createdAt: '2022-08-20 14:00:00' },
  { id: 9, user: '张三', action: '撤回', target: 'v1.2.0', detail: '撤回智能门锁发布版本', createdAt: '2022-08-15 09:30:00' },
  { id: 8, user: '系统', action: '同步', target: '知识库', detail: '自动同步QA数据到知识库引擎', createdAt: '2022-08-10 00:00:00' },
  { id: 7, user: '张三', action: '配置', target: '策略', detail: '修改精确匹配策略优先级', createdAt: '2022-08-01 11:00:00' },
  { id: 5, user: '王五', action: '导入', target: '批量', detail: '批量导入8条QA数据', createdAt: '2022-07-10 08:30:00' }
])
</script>

<style scoped>
.stat-card .stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}
.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}
.stat-info { flex: 1; }
.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}
.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}
.skill-bar {
  margin-bottom: 12px;
}
.bar-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
  font-size: 14px;
}
.status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.status-row:last-child { border-bottom: none; }
.status-count { font-size: 20px; font-weight: bold; color: #303133; }
</style>
