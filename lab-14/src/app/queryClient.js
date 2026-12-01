import { QueryClient } from '@tanstack/react-query'
import { HttpError } from '../shared/api/HttpError.js'

// Клієнт TanStack Query: у ньому зберігається кеш даних з сервера (§4.6).
// createQueryClient() викликають App.jsx і тести, тож кожен тест отримує
// новий клієнт із вашими налаштуваннями.
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Дані свіжі хвилину після відповіді: сторінка, відкрита вдруге
        // протягом цієї хвилини, показує їх без нового запиту.
        staleTime: 60_000,
        // 404 повторювати марно, а 500 чи недоступний сервер можуть
        // пройти з наступної спроби: дві повторні спроби, тобто три запити.
        retry: (failureCount, error) =>
          failureCount < 2 &&
          error instanceof HttpError &&
          (error.status === 0 || error.status >= 500),
      },
    },
  })
}
