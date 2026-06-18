import { mock, success, error } from '@/utils/request'

let strategies = [
  { id: 1, name: '精确匹配优先', type: 'exact', priority: 1, description: '当用户问题与标准问题完全一致时优先返回', enabled: true },
  { id: 2, name: '语义相似度匹配', type: 'semantic', priority: 2, description: '基于向量相似度匹配，阈值0.75', enabled: true, threshold: 0.75 },
  { id: 3, name: '关键词匹配', type: 'keyword', priority: 3, description: '提取关键词进行模糊匹配', enabled: true },
  { id: 4, name: '兜底回复', type: 'fallback', priority: 99, description: '未匹配到任何答案时的默认回复', enabled: true, content: '抱歉，我暂时没有找到相关答案，请稍后再试或联系人工客服。' }
]

let nextId = 100

mock.on('/api/strategy', {
  get: () => success({ list: strategies, total: strategies.length }),
  post: (data) => {
    const newStrategy = { id: nextId++, ...data, enabled: true }
    strategies.push(newStrategy)
    return success(newStrategy)
  }
})

mock.on('/api/strategy/', {
  put: (data) => {
    const idx = strategies.findIndex(s => s.id === data.id)
    if (idx >= 0) { strategies[idx] = { ...strategies[idx], ...data }; return success(strategies[idx]) }
    return error('策略不存在')
  },
  delete: ({ id }) => {
    const idx = strategies.findIndex(s => s.id === Number(id))
    if (idx >= 0) { strategies.splice(idx, 1); return success() }
    return error('策略不存在')
  }
})

export function getStrategies() { return mock.get('/api/strategy') }
export function createStrategy(data) { return mock.post('/api/strategy', data) }
export function updateStrategy(data) { return mock.put(`/api/strategy/${data.id}`, data) }
export function deleteStrategy(id) { return mock.delete(`/api/strategy/${id}`) }
