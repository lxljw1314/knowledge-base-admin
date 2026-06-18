import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/views/layout/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/Dashboard.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'skill',
        name: 'Skill',
        component: () => import('@/views/skill/SkillList.vue'),
        meta: { title: '技能维护' }
      },
      {
        path: 'qa/list',
        name: 'QAList',
        component: () => import('@/views/qa/QAList.vue'),
        meta: { title: '问答数据' }
      },
      {
        path: 'qa/edit/:id?',
        name: 'QAEdit',
        component: () => import('@/views/qa/QAEdit.vue'),
        meta: { title: '编辑问答' }
      },
      {
        path: 'qa/tag',
        name: 'TagManage',
        component: () => import('@/views/qa/TagManage.vue'),
        meta: { title: '问题标签' }
      },
      {
        path: 'qa/import',
        name: 'ImportQA',
        component: () => import('@/views/qa/ImportQA.vue'),
        meta: { title: '批量导入' }
      },
      {
        path: 'search',
        name: 'QASearch',
        component: () => import('@/views/search/QASearch.vue'),
        meta: { title: '问答检索' }
      },
      {
        path: 'test/single',
        name: 'SingleTest',
        component: () => import('@/views/search/SingleTest.vue'),
        meta: { title: '单条测试' }
      },
      {
        path: 'test/batch',
        name: 'BatchTest',
        component: () => import('@/views/search/BatchTest.vue'),
        meta: { title: '批量测试' }
      },
      {
        path: 'test/product',
        name: 'ProductTest',
        component: () => import('@/views/search/ProductTest.vue'),
        meta: { title: '产品级测试' }
      },
      {
        path: 'publish',
        name: 'Publish',
        component: () => import('@/views/publish/PublishList.vue'),
        meta: { title: '发布管理' }
      },
      {
        path: 'strategy',
        name: 'Strategy',
        component: () => import('@/views/strategy/StrategyConfig.vue'),
        meta: { title: '问答策略' }
      },
      {
        path: 'config/algo',
        name: 'AlgoConfig',
        component: () => import('@/views/config/AlgoConfig.vue'),
        meta: { title: '算法配置' }
      },
      {
        path: 'config/rule',
        name: 'RuleConfig',
        component: () => import('@/views/config/RuleConfig.vue'),
        meta: { title: '规则配置' }
      },
      {
        path: 'config/sync',
        name: 'SyncConfig',
        component: () => import('@/views/config/SyncConfig.vue'),
        meta: { title: '同义词管理' }
      },
      {
        path: 'config/multiturn',
        name: 'MultiTurnConfig',
        component: () => import('@/views/config/MultiTurnConfig.vue'),
        meta: { title: '多轮配置' }
      },
      {
        path: 'system/log',
        name: 'OpLog',
        component: () => import('@/views/system/OpLog.vue'),
        meta: { title: '操作日志' }
      },
      {
        path: 'system/version',
        name: 'VersionCompare',
        component: () => import('@/views/system/VersionCompare.vue'),
        meta: { title: '版本对比' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
