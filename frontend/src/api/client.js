
const API_BASE_URL = '/api'

async function request(endpoint, options = {}) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })
  } catch (error) {
    throw new Error('无法连接后端服务器，请检查后端是否启动。')
  }

  if (!response.ok) {
    throw new Error(`API 请求失败：HTTP ${response.status}`)
  }

  return response.json()
}

export const api = {
  getHealth() {
    return request('/health')
  },

  getInfo() {
    return request('/info')
  },

  getCountries() {
  return request('/countries')
},

createCountry(country) {
  return request('/countries', {
    method: 'POST',
    body: JSON.stringify(country),
  })
},

  sendMessage(message) {
    return request('/message', {
      method: 'POST',
      body: JSON.stringify({ message }),
    })
  },
}
