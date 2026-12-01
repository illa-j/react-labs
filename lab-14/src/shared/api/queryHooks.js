// Хуки даних вкладки TanStack Query: useQuery і useMutation (§4.6, §4.7).
// Що повертає кожен хук, описано в useApi.js. Запити й ключі описані в
// queries.js.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useUser } from '../auth/session.js'
import { fetchClient } from './fetchClient.js'
import {
  daySessionsQuery,
  movieQuery,
  movieSessionsQuery,
  moviesQuery,
  sessionQuery,
  ticketsQuery,
} from './queries.js'

export function useMovies() {
  return useQuery(moviesQuery())
}

export function useMovie(movieId) {
  return useQuery(movieQuery(movieId))
}

export function useMovieSessions(movieId) {
  return useQuery(movieSessionsQuery(movieId))
}

export function useDaySessions(day) {
  return useQuery(daySessionsQuery(day))
}

export function useTickets() {
  const user = useUser()
  return useQuery(ticketsQuery(user?.email))
}

// Бронювання — мутація (§4.7): useMutation не надсилає запит сам, його
// надсилає book.mutate(seats, { onSuccess, onError }). Після успіху квитки
// й усі дані сеансів застарілі; після 409 місце зайняв інший глядач, тож
// застарілі всі дані сеансів — і карта залу, і вільні місця на інших
// сторінках.
export function useBooking(sessionId) {
  const queryClient = useQueryClient()
  const session = useQuery(sessionQuery(sessionId))

  const book = useMutation({
    mutationFn: (seats) => fetchClient.post('/bookings', { sessionId, seats }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['sessions'] })
    },
    onError: (error) => {
      if (error.status === 409) {
        queryClient.invalidateQueries({ queryKey: ['sessions'] })
      }
    },
  })

  return { session, book }
}
