import { mock, success, error } from '@/utils/request'

let qaList = [
  { id: 1, skillId: 11, skillName: '智能灯泡', question: '如何连接智能灯泡到WiFi？', answer: '请先下载智能家居App，在设备页面点击"添加设备"，选择灯泡型号，按照提示长按灯泡开关3秒进入配对模式，然后在App中完成WiFi配置。', tags: ['连接问题', '配置'], status: 1, version: 3, similarity: 0, createdAt: '2022-06-10', updatedAt: '2022-07-15' },
  { id: 2, skillId: 11, skillName: '智能灯泡', question: '智能灯泡支持调光吗？', answer: '是的，本款智能灯泡支持无极调光，亮度范围1%-100%。您可以通过App滑动条或语音助手进行调节。同时支持色温调节，范围2700K-6500K。', tags: ['功能咨询'], status: 1, version: 2, similarity: 0, createdAt: '2022-06-12', updatedAt: '2022-07-20' },
  { id: 3, skillId: 11, skillName: '智能灯泡', question: '灯泡离线了怎么办？', answer: '灯泡离线通常有以下原因：1. WiFi信号不稳定，请检查路由器状态；2. 灯泡断电，请确认开关已打开；3. 设备被重置，需要重新配对。建议先尝试关闭并重新打开App刷新设备列表。', tags: ['故障排查', '离线'], status: 1, version: 1, similarity: 0.85, createdAt: '2022-06-20', updatedAt: '2022-06-20' },
  { id: 4, skillId: 12, skillName: '智能门锁', question: '忘记密码如何开锁？', answer: '您可以通过以下方式开锁：1. 使用已录入的指纹；2. 使用实体钥匙；3. 通过App远程开锁；4. 使用临时密码（需提前在App中生成）。如需重置密码，请联系客服或使用管理员权限在App中操作。', tags: ['密码问题', '开锁'], status: 1, version: 2, similarity: 0, createdAt: '2022-06-25', updatedAt: '2022-08-05' },
  { id: 5, skillId: 12, skillName: '智能门锁', question: '门锁电量不足会怎样？', answer: '门锁电量低于20%时，每次开锁会有语音提醒。电量低于5%时，App会推送低电量通知。完全没电时，可使用Type-C应急供电接口（位于门锁底部）临时供电开锁，或更换4节AA电池。', tags: ['电量问题', '故障排查'], status: 1, version: 1, similarity: 0, createdAt: '2022-07-01', updatedAt: '2022-07-01' },
  { id: 6, skillId: 13, skillName: '智能摄像头', question: '摄像头画面模糊怎么办？', answer: '画面模糊可能原因：1. 镜头有污渍，请用超细纤维布擦拭；2. 分辨率设置过低，请在App中调整为"高清"或"超清"；3. 网络带宽不足导致自动降低码率；4. 红外模式下夜间画面有颗粒感属正常现象。', tags: ['故障排查', '画质'], status: 1, version: 1, similarity: 0, createdAt: '2022-07-05', updatedAt: '2022-07-05' },
  { id: 7, skillId: 21, skillName: '智能手表', question: '手表如何测量心率？', answer: '手表背面内置光学心率传感器，佩戴时请确保手表背面紧贴手腕皮肤，不要过松或过紧。可在App中开启"持续监测"，设备将每10分钟自动测量一次心率。运动模式下会实时监测。', tags: ['健康监测', '功能咨询'], status: 1, version: 1, similarity: 0, createdAt: '2022-07-10', updatedAt: '2022-07-10' },
  { id: 8, skillId: 21, skillName: '智能手表', question: '手表防水等级是多少？', answer: '本产品防水等级为5ATM（50米防水），可以佩戴游泳、淋浴。但不适用于热水、蒸汽环境（如桑拿、温泉）。游泳后请冲洗并擦干表带。', tags: ['产品参数', '防水'], status: 1, version: 2, similarity: 0, createdAt: '2022-07-15', updatedAt: '2022-08-10' },
  { id: 9, skillId: 31, skillName: '导航仪', question: '如何更新地图数据？', answer: '地图每季度更新一次。连接WiFi后，进入"设置 > 地图管理 > 检查更新"。下载更新包约需200-500MB，建议在夜间自动更新。也通过电脑访问官网下载离线更新包，拷贝至设备USB接口进行更新。', tags: ['地图', '更新'], status: 1, version: 4, similarity: 0, createdAt: '2022-07-20', updatedAt: '2022-08-15' },
  { id: 10, skillId: 32, skillName: '行车记录仪', question: '录像文件在哪里查看？', answer: '可通过以下方式查看录像：1. 在设备屏幕上直接点击"回放"；2. 通过App远程查看（需设备联网）；3. 取出TF卡插入电脑读取。录像文件按日期和时间自动命名，存储在/DCIM/CAM/目录下。', tags: ['录像', '回放'], status: 0, version: 1, similarity: 0, createdAt: '2022-07-25', updatedAt: '2022-07-25' },
  { id: 11, skillId: 41, skillName: '智能血压计', question: '血压测量结果准确吗？', answer: '本产品采用示波法测量原理，已通过CFDA二类医疗器械认证。测量误差：±3mmHg（收缩压/舒张压），±5%（脉搏）。为确保准确性，测量前请静坐5分钟，保持手臂与心脏同高，测量过程中不要说话。', tags: ['准确性', '医疗器械'], status: 1, version: 1, similarity: 0, createdAt: '2022-08-01', updatedAt: '2022-08-01' },
  { id: 12, skillId: 11, skillName: '智能灯泡', question: '灯泡支持哪些语音助手？', answer: '支持天猫精灵、小爱同学、小度音箱、Apple HomeKit、Amazon Alexa、Google Home。请在对应App中添加设备并授权控制。', tags: ['语音控制', '兼容性'], status: 2, version: 1, similarity: 0.72, createdAt: '2022-08-05', updatedAt: '2022-08-05' }
]

let nextId = 100

mock.on('/api/qa', {
  get: (params) => {
    let result = [...qaList]
    if (params.skillId) {
      result = result.filter(q => q.skillId === Number(params.skillId))
    }
    if (params.status !== undefined && params.status !== '') {
      result = result.filter(q => q.status === Number(params.status))
    }
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      result = result.filter(q =>
        q.question.toLowerCase().includes(kw) ||
        q.answer.toLowerCase().includes(kw)
      )
    }
    if (params.tag) {
      result = result.filter(q => q.tags.includes(params.tag))
    }
    const page = params.page || 1
    const pageSize = params.pageSize || 10
    const total = result.length
    const start = (page - 1) * pageSize
    const list = result.slice(start, start + pageSize)
    return success({ list, total, page, pageSize })
  },
  post: (data) => {
    const newQA = {
      id: nextId++,
      skillId: data.skillId,
      skillName: data.skillName || '未分类',
      question: data.question,
      answer: data.answer || '',
      tags: data.tags || [],
      status: 0,
      version: 1,
      similarity: 0,
      createdAt: '2022-07-20',
      updatedAt: '2022-07-20'
    }
    // Check for similar questions
    const similar = qaList.filter(q =>
      q.question.includes(data.question.slice(0, 5)) ||
      data.question.includes(q.question.slice(0, 5))
    )
    if (similar.length > 0) {
      newQA.similarity = 0.8 + Math.random() * 0.15
      return success({ qa: newQA, similarQuestions: similar.map(s => ({ id: s.id, question: s.question, similarity: (0.7 + Math.random() * 0.25).toFixed(2) })) })
    }
    qaList.unshift(newQA)
    return success({ qa: newQA, similarQuestions: [] })
  }
})

mock.on('/api/qa/', {
  get: ({ id }) => {
    const qa = qaList.find(q => q.id === Number(id))
    return qa ? success(qa) : error('问答不存在')
  },
  put: (data) => {
    const idx = qaList.findIndex(q => q.id === data.id)
    if (idx >= 0) {
      qaList[idx] = { ...qaList[idx], ...data, updatedAt: '2022-08-01', version: qaList[idx].version + 1 }
      return success(qaList[idx])
    }
    return error('问答不存在')
  },
  delete: ({ id }) => {
    const idx = qaList.findIndex(q => q.id === Number(id))
    if (idx >= 0) {
      qaList.splice(idx, 1)
      return success()
    }
    return error('问答不存在')
  }
})

mock.on('/api/qa/batch-import', {
  post: (data) => {
    const imported = (data.items || []).map((item, i) => ({
      id: nextId++,
      skillId: item.skillId || 11,
      skillName: item.skillName || '智能灯泡',
      question: item.question,
      answer: item.answer || '',
      tags: item.tags || [],
      status: 0,
      version: 1,
      similarity: 0,
      createdAt: '2022-07-20',
      updatedAt: '2022-07-20'
    }))
    qaList = [...imported, ...qaList]
    return success({ count: imported.length })
  }
})

mock.on('/api/tag', {
  get: () => {
    const tags = [
      { id: 1, name: '连接问题', color: '#409EFF', count: 8 },
      { id: 2, name: '故障排查', color: '#E6A23C', count: 15 },
      { id: 3, name: '功能咨询', color: '#67C23A', count: 22 },
      { id: 4, name: '产品参数', color: '#F56C6C', count: 6 },
      { id: 5, name: '配置', color: '#909399', count: 10 },
      { id: 6, name: '语音控制', color: '#E6A23C', count: 4 },
      { id: 7, name: '兼容性', color: '#409EFF', count: 3 },
      { id: 8, name: '离线', color: '#F56C6C', count: 5 },
      { id: 9, name: '健康监测', color: '#67C23A', count: 7 },
      { id: 10, name: '防水', color: '#909399', count: 2 }
    ]
    return success(tags)
  },
  post: (data) => {
    return success({ id: Math.floor(Math.random() * 1000) + 100, ...data, count: 0 })
  }
})

export function getQAList(params = {}) {
  return mock.get('/api/qa', params)
}

export function getQA(id) {
  return mock.get(`/api/qa/${id}`)
}

export function createQA(data) {
  return mock.post('/api/qa', data)
}

export function updateQA(data) {
  return mock.put(`/api/qa/${data.id}`, data)
}

export function deleteQA(id) {
  return mock.delete(`/api/qa/${id}`)
}

export function batchImportQA(data) {
  return mock.post('/api/qa/batch-import', data)
}

export function getTags() {
  return mock.get('/api/tag')
}

export function createTag(data) {
  return mock.post('/api/tag', data)
}
