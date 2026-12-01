// Опис запитів вкладки TanStack Query (§4.6): ключ і функція запиту разом,
// щоб усі хуки, яким потрібні ці дані, брали їх з одного місця. Ключі йдуть
// від загального до конкретного, тож інвалідація ['sessions'] позначає
// застарілими всі дані сеансів, а ['tickets'] — квитки будь-якого
// користувача.
import { queryOptions } from '@tanstack/react-query'
import { fetchClient } from './fetchClient.js'

export function moviesQuery() {
  return queryOptions({
    queryKey: ['movies'],
    queryFn: ({ signal }) => fetchClient.get('/movies', { signal }),
  })
}

export function movieQuery(movieId) {
  return queryOptions({
    queryKey: ['movies', movieId],
    queryFn: ({ signal }) => fetchClient.get(`/movies/${movieId}`, { signal }),
  })
}

export function movieSessionsQuery(movieId) {
  return queryOptions({
    queryKey: ['sessions', { movieId }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?movieId=${movieId}`, { signal }),
  })
}

export function daySessionsQuery(day) {
  return queryOptions({
    queryKey: ['sessions', { day }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?day=${day}`, { signal }),
  })
}

// Карта залу: місця займають інші глядачі, тож ці дані застарілі одразу і
// сайт запитує їх щоразу, коли відкривають бронювання.
export function sessionQuery(sessionId) {
  return queryOptions({
    queryKey: ['sessions', sessionId],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions/${sessionId}`, { signal }),
    staleTime: 0,
  })
}

// Пошта — частина ключа, бо відповідь залежить від того, хто ввійшов, хоч
// функція запиту й не використовує її (токен додає клієнт).
export function ticketsQuery(email) {
  return queryOptions({
    queryKey: ['tickets', email],
    queryFn: ({ signal }) => fetchClient.get('/tickets', { signal }),
  })
}
