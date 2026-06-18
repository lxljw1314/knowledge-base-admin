import { mock, success } from '@/utils/request'

const logList = [
  { id: 1, user: '张三', action: '发布', target: 'v1.0.0', detail: '首次发布全部45条QA', ip: '192.168.1.100', createdAt: '2022-06-15 10:00:00' },
  { id: 2, user: '张三', action: '新增', target: 'QA#1', detail: '新增问答：如何连接智能灯泡到WiFi？', ip: '192.168.1.100', createdAt: '2022-06-15 09:45:00' },
  { id: 3, user: '李四', action: '修改', target: 'QA#4', detail: '修改问答答案内容', ip: '192.168.1.101', createdAt: '2022-07-01 14:20:00' },
  { id: 4, user: '李四', action: '发布', target: 'v1.1.0', detail: '发布智能灯泡相关12条QA', ip: '192.168.1.101', createdAt: '2022-07-01 14:30:00' },
  { id: 5, user: '王五', action: '导入', target: '批量', detail: '批量导入8条QA数据', ip: '192.168.1.102', createdAt: '2022-07-10 08:30:00' },
  { id: 6, user: '王五', action: '删除', target: 'QA#12', detail: '删除问答：灯泡支持哪些语音助手？', ip: '192.168.1.102', createdAt: '2022-07-20 16:00:00' },
  { id: 7, user: '张三', action: '配置', target: '策略', detail: '修改精确匹配策略优先级', ip: '192.168.1.100', createdAt: '2022-08-01 11:00:00' },
  { id: 8, user: '系统', action: '同步', target: '知识库', detail: '自动同步QA数据到知识库引擎', ip: '127.0.0.1', createdAt: '2022-08-10 00:00:00' },
  { id: 9, user: '张三', action: '撤回', target: 'v1.2.0', detail: '撤回智能门锁发布版本', ip: '192.168.1.100', createdAt: '2022-08-15 09:30:00' },
  { id: 10, user: '李四', action: '新增', target: '同义词', detail: '新增同义词组：连不上/连接失败/断开', ip: '192.168.1.101', createdAt: '2022-08-20 14:00:00' }
]

mock.on('/api/log', {
  get: (params) => {
    let result = [...logList]
    if (params.action) result = result.filter(l => l.action === params.action)
    if (params.user) result = result.filter(l => l.user === params.user)
    const page = params.page || 1
    const pageSize = params.pageSize || 10
    const total = result.length
    const start = (page - 1) * pageSize
    return success({ list: result.slice(start, start + pageSize), total, page, pageSize })
  }
})

mock.on('/api/log/actions', {
  get: () => success(['新增', '修改', '删除', '发布', '撤回', '导入', '配置', '同步'])
})

export function getLogs(params = {}) { return mock.get('/api/log', params) }
export function getLogActions() { return mock.get('/api/log/actions') }
