import { mock, success, error } from '@/utils/request'

mock.on('/api/test', {
  post: (data) => {
    // Mock test response from QA engine
    const qaPool = [
      { question: '如何连接智能灯泡到WiFi？', answer: '请先下载智能家居App，在设备页面点击"添加设备"...', score: 0.95 },
      { question: '智能灯泡支持调光吗？', answer: '是的，本款智能灯泡支持无极调光...', score: 0.88 },
      { question: '忘记密码如何开锁？', answer: '您可以通过以下方式开锁：1. 使用已录入的指纹...', score: 0.82 },
      { question: '手表如何测量心率？', answer: '手表背面内置光学心率传感器...', score: 0.76 }
    ]

    const keyword = (data.question || '').slice(0, 4)
    const matched = qaPool.filter(q => q.question.includes(keyword))

    if (matched.length > 0) {
      return success({
        results: matched,
        answer: matched[0].answer,
        matchedQA: matched[0].question,
        score: matched[0].score,
        status: 'matched'
      })
    }

    return success({
      results: qaPool.slice(0, 2).map(q => ({ ...q, score: 0.3 + Math.random() * 0.3 })),
      answer: '抱歉，我暂时没有找到相关答案。请联系人工客服。',
      matchedQA: null,
      score: 0.25,
      status: 'no_match'
    })
  }
})

mock.on('/api/test/batch', {
  post: (data) => {
    const questions = data.questions || []
    const results = questions.map((q, i) => ({
      id: i + 1,
      question: q,
      matched: Math.random() > 0.3,
      answer: Math.random() > 0.3 ? '这是模拟的问答引擎返回答案...' : null,
      score: Math.random() * 0.5 + 0.5,
      timeCost: (Math.random() * 200 + 50).toFixed(0)
    }))
    const matchRate = (results.filter(r => r.matched).length / results.length * 100).toFixed(1)
    return success({ results, matchRate, totalCount: results.length, matchedCount: results.filter(r => r.matched).length })
  }
})

export function runSingleTest(data) {
  return mock.post('/api/test', data)
}

export function runBatchTest(data) {
  return mock.post('/api/test/batch', data)
}
