<template>
  <div class="layout">
    <el-aside width="220px">
      <div class="logo">
        <el-icon :size="24"><Reading /></el-icon>
        <span>知识库管理</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#001529"
        text-color="#ffffffb3"
        active-text-color="#ffffff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Odometer /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>

        <el-sub-menu index="skill-group">
          <template #title>
            <el-icon><Grid /></el-icon>
            <span>技能维护</span>
          </template>
          <el-menu-item index="/skill">技能分类</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="qa-group">
          <template #title>
            <el-icon><ChatDotRound /></el-icon>
            <span>问答数据</span>
          </template>
          <el-menu-item index="/qa/list">数据管理</el-menu-item>
          <el-menu-item index="/qa/tag">问题标签</el-menu-item>
          <el-menu-item index="/qa/import">批量导入</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="test-group">
          <template #title>
            <el-icon><Monitor /></el-icon>
            <span>检索与测试</span>
          </template>
          <el-menu-item index="/search">问答检索</el-menu-item>
          <el-menu-item index="/test/single">单条测试</el-menu-item>
          <el-menu-item index="/test/batch">批量测试</el-menu-item>
          <el-menu-item index="/test/product">产品级测试</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="/publish">
          <el-icon><Upload /></el-icon>
          <span>发布管理</span>
        </el-menu-item>

        <el-menu-item index="/strategy">
          <el-icon><Connection /></el-icon>
          <span>问答策略</span>
        </el-menu-item>

        <el-sub-menu index="config-group">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>问答配置</span>
          </template>
          <el-menu-item index="/config/algo">算法配置</el-menu-item>
          <el-menu-item index="/config/rule">规则配置</el-menu-item>
          <el-menu-item index="/config/sync">同义词管理</el-menu-item>
          <el-menu-item index="/config/multiturn">多轮配置</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="system-group">
          <template #title>
            <el-icon><Tools /></el-icon>
            <span>系统管理</span>
          </template>
          <el-menu-item index="/system/log">操作日志</el-menu-item>
          <el-menu-item index="/system/version">版本对比</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header>
        <div class="header-content">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-if="currentTitle">{{ currentTitle }}</el-breadcrumb-item>
          </el-breadcrumb>
          <div class="header-right">
            <el-tag size="small" type="info">Demo 环境</el-tag>
            <el-avatar :size="32" style="margin-left: 12px; background: #409eff">
              管
            </el-avatar>
          </div>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
const currentTitle = computed(() => route.meta?.title || '')
</script>

<style scoped>
.layout {
  height: 100vh;
  display: flex;
}

.el-aside {
  background: #001529;
  overflow-y: auto;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid #ffffff1a;
}

.el-header {
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  padding: 0 20px;
  display: flex;
  align-items: center;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.header-right {
  display: flex;
  align-items: center;
}

.el-main {
  background: #f5f7fa;
  padding: 20px;
}
</style>
