import { mock, success, error } from '@/utils/request'

let publishRecords = [
  { id: 1, version: 'v1.0.0', skillName: '全部', status: 1, qaCount: 45, publishedAt: '2022-06-15 10:00:00', publishedBy: '张三', effectiveRule: '立即生效', notes: '首次发布' },
  { id: 2, version: 'v1.1.0', skillName: '智能灯泡', status: 1, qaCount: 12, publishedAt: '2022-07-01 14:30:00', publishedBy: '张三', effectiveRule: '立即生效', notes: '新增灯泡相关QA' },
  { id: 3, version: 'v1.2.0', skillName: '智能门锁', status: 2, qaCount: 8, publishedAt: '2022-07-15 09:00:00', publishedBy: '李四', effectiveRule: '定时生效(2022-07-20)', notes: '门锁QA更新' },
  { id: 4, version: 'v1.3.0', skillName: '智能手表', status: 0, qaCount: 6, publishedAt: null, publishedBy: '王五', effectiveRule: '立即生效', notes: '草稿' },
  { id: 5, version: 'v1.2.1', skillName: '智能门锁', status: 1, qaCount: 3, publishedAt: '2022-07-25 11:00:00', publishedBy: '张三', effectiveRule: '立即生效', notes: '门锁紧急修复' },
  { id: 6, version: 'v2.0.0', skillName: '全部', status: 1, qaCount: 120, publishedAt: '2022-08-10 00:00:00', publishedBy: '系统', effectiveRule: '定时生效(2022-08-10)', notes: '全量更新' }
]

let nextId = 100

mock.on('/api/publish', {
  get: () => {
    return success({ list: publishRecords, total: publishRecords.length })
  },
  post: (data) => {
    const record = {
      id: nextId++,
      version: `v${Math.floor(Math.random() * 3)}.${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 10)}`,
      skillName: data.skillName || '全部',
      status: 0,
      qaCount: data.qaCount || 0,
      publishedAt: null,
      publishedBy: '当前用户',
      effectiveRule: data.effectiveRule || '立即生效',
      notes: data.notes || ''
    }
    publishRecords.push(record)
    return success(record)
  }
})

mock.on('/api/publish/', {
  put: (data) => {
    const idx = publishRecords.findIndex(r => r.id === data.id)
    if (idx >= 0) {
      if (data.action === 'publish') {
        publishRecords[idx].status = 1
        publishRecords[idx].publishedAt = '2022-08-01 10:00:00'
      } else if (data.action === 'revoke') {
        publishRecords[idx].status = 2
      }
      publishRecords[idx] = { ...publishRecords[idx], ...data }
      return success(publishRecords[idx])
    }
    return error('记录不存在')
  },
  delete: ({ id }) => {
    const idx = publishRecords.findIndex(r => r.id === Number(id))
    if (idx >= 0 && publishRecords[idx].status === 0) {
      publishRecords.splice(idx, 1)
      return success()
    }
    return error('只能删除草稿状态的记录')
  }
})

mock.on('/api/publish/diff', {
  post: (data) => {
    return success({
      added: [
        { id: 101, question: '新增问题A', type: 'add' },
        { id: 102, question: '新增问题B', type: 'add' }
      ],
      modified: [
        { id: 5, question: '智能灯泡支持调光吗？', change: '答案内容更新', type: 'modify' }
      ],
      removed: [
        { id: 12, question: '灯泡支持哪些语音助手？', type: 'remove' }
      ],
      stats: { added: 2, modified: 1, removed: 1 }
    })
  }
})

export function getPublishList() {
  return mock.get('/api/publish')
}

export function createPublish(data) {
  return mock.post('/api/publish', data)
}

export function updatePublish(data) {
  return mock.put(`/api/publish/${data.id}`, data)
}

export function deletePublish(id) {
  return mock.delete(`/api/publish/${id}`)
}

export function getVersionDiff(data) {
  return mock.post('/api/publish/diff', data)
}
