// Mock HTTP layer - simulates API calls with mock data
const delay = (min = 200, max = 600) =>
  new Promise(resolve => setTimeout(resolve, min + Math.random() * (max - min)))

class MockRequest {
  constructor() {
    this.handlers = {}
  }

  // Register a mock handler for a URL pattern
  on(pattern, handler) {
    this.handlers[pattern] = handler
  }

  async get(url, params = {}) {
    await delay()
    const handler = this.findHandler(url)
    if (handler && handler.get) {
      return handler.get(params)
    }
    return { code: 200, data: null, message: 'success' }
  }

  async post(url, data = {}) {
    await delay(300, 800)
    const handler = this.findHandler(url)
    if (handler && handler.post) {
      return handler.post(data)
    }
    return { code: 200, data: null, message: 'success' }
  }

  async put(url, data = {}) {
    await delay(300, 800)
    const handler = this.findHandler(url)
    if (handler && handler.put) {
      return handler.put(data)
    }
    return { code: 200, data: null, message: 'success' }
  }

  async delete(url, params = {}) {
    await delay(300, 800)
    const handler = this.findHandler(url)
    if (handler && handler.delete) {
      return handler.delete(params)
    }
    return { code: 200, data: null, message: 'success' }
  }

  findHandler(url) {
    for (const [pattern, handler] of Object.entries(this.handlers)) {
      if (url.includes(pattern)) {
        return handler
      }
    }
    return null
  }
}

export const mock = new MockRequest()

export function success(data = null, message = 'success') {
  return { code: 200, data, message }
}

export function error(message = '操作失败', code = 500) {
  return { code, data: null, message }
}
