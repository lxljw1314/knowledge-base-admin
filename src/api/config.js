import { mock, success, error } from '@/utils/request'

let algoConfig = {
  algorithm: 'vector',
  algorithmName: '向量语义匹配',
  similarityThreshold: 0.75,
  maxResults: 5,
  enableKeyword: true,
  enableSynonym: true,
  enableSpellCheck: true
}

let rules = [
  { id: 1, name: '工作时间规则', type: 'time_range', value: '09:00-18:00', enabled: true, description: '仅在工作时间生效' },
  { id: 2, name: '全部用户可见', type: 'visibility', value: 'all', enabled: true, description: '对所有用户可见' },
  { id: 3, name: '定时发布', type: 'scheduled', value: '2022-08-15 00:00:00', enabled: false, description: '在指定时间自动生效' }
]

let synonymGroups = [
  { id: 1, words: ['怎么', '如何', '怎样', '咋样'], usageCount: 45 },
  { id: 2, words: ['不行', '不可以', '不可以的', '不能'], usageCount: 32 },
  { id: 3, words: ['多少钱', '价格', '费用', '收费'], usageCount: 28 },
  { id: 4, words: ['坏了', '故障', '出问题', '异常'], usageCount: 56 },
  { id: 5, words: ['连不上', '连接失败', '断开', '掉线'], usageCount: 38 }
]

let nextId = 100

mock.on('/api/config/algo', {
  get: () => success(algoConfig),
  put: (data) => {
    algoConfig = { ...algoConfig, ...data }
    return success(algoConfig)
  }
})

mock.on('/api/config/rule', {
  get: () => success({ list: rules, total: rules.length }),
  post: (data) => {
    const newRule = { id: nextId++, ...data }
    rules.push(newRule)
    return success(newRule)
  }
})

mock.on('/api/config/rule/', {
  put: (data) => {
    const idx = rules.findIndex(r => r.id === data.id)
    if (idx >= 0) { rules[idx] = { ...rules[idx], ...data }; return success(rules[idx]) }
    return error('规则不存在')
  },
  delete: ({ id }) => {
    const idx = rules.findIndex(r => r.id === Number(id))
    if (idx >= 0) { rules.splice(idx, 1); return success() }
    return error('规则不存在')
  }
})

mock.on('/api/config/synonym', {
  get: () => success({ list: synonymGroups, total: synonymGroups.length }),
  post: (data) => {
    const newGroup = { id: nextId++, words: data.words || [], usageCount: 0 }
    synonymGroups.push(newGroup)
    return success(newGroup)
  }
})

mock.on('/api/config/synonym/', {
  put: (data) => {
    const idx = synonymGroups.findIndex(s => s.id === data.id)
    if (idx >= 0) { synonymGroups[idx] = { ...synonymGroups[idx], ...data }; return success(synonymGroups[idx]) }
    return error('同义词组不存在')
  },
  delete: ({ id }) => {
    const idx = synonymGroups.findIndex(s => s.id === Number(id))
    if (idx >= 0) { synonymGroups.splice(idx, 1); return success() }
    return error('同义词组不存在')
  }
})

export function getAlgoConfig() { return mock.get('/api/config/algo') }
export function updateAlgoConfig(data) { return mock.put('/api/config/algo', data) }
export function getRules() { return mock.get('/api/config/rule') }
export function createRule(data) { return mock.post('/api/config/rule', data) }
export function updateRule(data) { return mock.put(`/api/config/rule/${data.id}`, data) }
export function deleteRule(id) { return mock.delete(`/api/config/rule/${id}`) }
export function getSynonyms() { return mock.get('/api/config/synonym') }
export function createSynonym(data) { return mock.post('/api/config/synonym', data) }
export function updateSynonym(data) { return mock.put(`/api/config/synonym/${data.id}`, data) }
export function deleteSynonym(id) { return mock.delete(`/api/config/synonym/${id}`) }
