import { mock, success, error } from '@/utils/request'

let skills = [
  { id: 1, name: '智能家居', parentId: null, sort: 1, qaCount: 45, status: 1, createdAt: '2022-06-01', children: [
    { id: 11, name: '智能灯泡', parentId: 1, sort: 1, qaCount: 15, status: 1, createdAt: '2022-06-01' },
    { id: 12, name: '智能门锁', parentId: 1, sort: 2, qaCount: 18, status: 1, createdAt: '2022-06-05' },
    { id: 13, name: '智能摄像头', parentId: 1, sort: 3, qaCount: 12, status: 1, createdAt: '2022-06-10' }
  ]},
  { id: 2, name: '穿戴设备', parentId: null, sort: 2, qaCount: 32, status: 1, createdAt: '2022-06-15', children: [
    { id: 21, name: '智能手表', parentId: 2, sort: 1, qaCount: 20, status: 1, createdAt: '2022-06-15' },
    { id: 22, name: '智能耳机', parentId: 2, sort: 2, qaCount: 12, status: 1, createdAt: '2022-06-20' }
  ]},
  { id: 3, name: '车载设备', parentId: null, sort: 3, qaCount: 28, status: 1, createdAt: '2022-07-01', children: [
    { id: 31, name: '导航仪', parentId: 3, sort: 1, qaCount: 16, status: 1, createdAt: '2022-07-01' },
    { id: 32, name: '行车记录仪', parentId: 3, sort: 2, qaCount: 12, status: 1, createdAt: '2022-07-05' }
  ]},
  { id: 4, name: '健康设备', parentId: null, sort: 4, qaCount: 15, status: 1, createdAt: '2022-07-15', children: [] }
]

let nextId = 100

mock.on('/api/skill', {
  get: () => {
    return success({ list: skills, total: skills.length })
  },
  post: (data) => {
    const newSkill = {
      id: nextId++,
      name: data.name,
      parentId: data.parentId || null,
      sort: data.sort || 0,
      qaCount: 0,
      status: 1,
      createdAt: '2022-06-15',
      children: []
    }
    skills.push(newSkill)
    return success(newSkill)
  }
})

mock.on('/api/skill/', {
  put: (data) => {
    const idx = skills.findIndex(s => s.id === data.id)
    if (idx >= 0) {
      skills[idx] = { ...skills[idx], ...data }
      return success(skills[idx])
    }
    return error('技能不存在')
  },
  delete: ({ id }) => {
    const idx = skills.findIndex(s => s.id === Number(id))
    if (idx >= 0) {
      skills.splice(idx, 1)
      return success()
    }
    return error('技能不存在')
  }
})

export function getSkillList() {
  return mock.get('/api/skill')
}

export function createSkill(data) {
  return mock.post('/api/skill', data)
}

export function updateSkill(data) {
  return mock.put(`/api/skill/${data.id}`, data)
}

export function deleteSkill(id) {
  return mock.delete(`/api/skill/${id}`)
}
