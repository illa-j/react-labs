// API-клієнт на Axios (§4.5): ті самі методи get і post і той самий
// контракт, що описаний у fetchClient.js, і ті самі тести,
// tests/client.test.js.
import axios from 'axios'
import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

// Екземпляр Axios: baseURL діє на кожен його запит, тож шлях '/movies'
// екземпляр надсилає на '/api/movies'.
const instance = axios.create({ baseURL: '/api' })

// Перехоплювач запиту додає токен користувача, який увійшов.
instance.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

// Перехоплювач відповіді: успішна відповідь повертає тіло, а помилка стає
// HttpError, як у fetchClient. Статус перевіряти не треба — Axios сам
// відхиляє відповідь поза 2xx.
instance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Скасування — не помилка запиту: застосунок сам скасував його.
    if (axios.isCancel(error)) return Promise.reject(error)
    if (!error.response) {
      return Promise.reject(new HttpError(0, 'Сервер недоступний'))
    }

    const { status, data } = error.response
    const message = data?.message ?? `Помилка ${status}`
    const body = data && typeof data === 'object' ? data : null
    return Promise.reject(new HttpError(status, message, body))
  },
)

export const axiosClient = {
  get(path, options = {}) {
    return instance.get(path, options)
  },
  post(path, body, options = {}) {
    return instance.post(path, body, options)
  },
}
