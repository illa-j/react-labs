// API-клієнт на fetch (§4.4). Обидва клієнти, цей і axiosClient.js (§4.5),
// виконують той самий контракт, і його перевіряють ті самі тести,
// tests/client.test.js:
//
// - get(path, { signal }) надсилає GET на адресу '/api' + path, а
//   post(path, body, { signal }) — POST з тілом body. Обидва повертають
//   проміс, який завершується тілом відповіді, прочитаним з JSON;
// - відповідь зі статусом поза 200–299 відхиляє проміс помилкою
//   HttpError(status, message, body) з ./HttpError.js. message — поле
//   message тіла відповіді або «Помилка <status>», якщо такого поля немає
//   чи тіло не в JSON;
// - запит, який не дійшов до сервера, відхиляє проміс помилкою
//   HttpError(0, 'Сервер недоступний');
// - запит, скасований через signal, відхиляє проміс тією помилкою
//   скасування, яку кинув fetch (чи Axios), а не HttpError;
// - якщо користувач увійшов, тобто getToken() з ../auth/session.js
//   повертає токен, запит має заголовок Authorization: Bearer <токен>.
//   Запит гостя такого заголовка не має;
// - post надсилає body як JSON із заголовком
//   Content-Type: application/json.
import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

// Заголовок Authorization є лише в запиті користувача, який увійшов.
function authHeaders() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// Тіло помилки читаємо з JSON, лише коли сервер справді надіслав JSON:
// інакше сторінка показала б HTML-сторінку помилки як повідомлення.
async function readErrorBody(response) {
  const type = response.headers.get('Content-Type')
  return type?.includes('application/json') ? response.json() : null
}

async function request(path, { method, body, signal } = {}) {
  const headers = { Accept: 'application/json', ...authHeaders() }
  const init = { method, headers, signal }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(`/api${path}`, init)
  } catch (error) {
    // Скасування — не помилка запиту: застосунок сам скасував його, тож
    // віддаємо помилку fetch далі без змін.
    if (signal?.aborted) throw error
    throw new HttpError(0, 'Сервер недоступний')
  }

  if (!response.ok) {
    const data = await readErrorBody(response)
    const message = data?.message ?? `Помилка ${response.status}`
    throw new HttpError(response.status, message, data)
  }

  return response.json()
}

export const fetchClient = {
  get(path, options) {
    return request(path, { ...options, method: 'GET' })
  },
  post(path, body, options) {
    return request(path, { ...options, method: 'POST', body })
  },
}
