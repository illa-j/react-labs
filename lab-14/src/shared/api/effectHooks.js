import { useEffect, useState } from 'react'
import { useClient } from './client.js'

// Хуки даних вкладок fetch і Axios: запит в ефекті, стан — у компоненті. Що
// повертає кожен хук, описано в useApi.js. Запити надсилає клієнт вкладки
// (useClient() з client.js): fetchClient у вкладці fetch, axiosClient у
// вкладці Axios.
//
// Результат зберігається разом з адресою, для якої його отримано: поки
// адреса результату не збігається з path, даних для path ще немає, і хук
// повертає isPending. Так ефект не скидає стан синхронно, чого не дозволяє
// правило react-hooks/set-state-in-effect.

function useRequest(path) {
  const client = useClient()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, data, error: null })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, data: undefined, error })
      },
    )
    return () => controller.abort()
  }, [client, path, attempt])

  const current = result?.path === path ? result : null
  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
    refetch: () => setAttempt((count) => count + 1),
  }
}

export function useMovies() {
  return useRequest('/movies')
}

export function useMovie(movieId) {
  return useRequest(`/movies/${movieId}`)
}

export function useMovieSessions(movieId) {
  return useRequest(`/sessions?movieId=${movieId}`)
}

export function useDaySessions(day) {
  return useRequest(`/sessions?day=${day}`)
}

export function useTickets() {
  return useRequest('/tickets')
}

// Бронювання вкладок fetch і Axios: isPending і помилка — у стані хука, як
// у addComment блогу з §4.3. Поки запит триває, сторінка вимикає кнопку, тож
// другий клік не надсилає другого бронювання. Відповідь 409 означає, що
// місце зайняв інший глядач, і карта залу на сторінці застаріла — тоді
// перезапитуємо сеанс.
export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest(`/sessions/${sessionId}`)
  const [state, setState] = useState({ isPending: false, error: null })

  function mutate(seats, { onSuccess, onError } = {}) {
    setState({ isPending: true, error: null })
    client.post('/bookings', { sessionId, seats }).then(
      (data) => {
        setState({ isPending: false, error: null })
        onSuccess?.(data)
      },
      (error) => {
        setState({ isPending: false, error })
        onError?.(error)
        if (error.status === 409) session.refetch()
      },
    )
  }

  return {
    session,
    book: {
      mutate,
      isPending: state.isPending,
      isError: state.error !== null,
      error: state.error,
    },
  }
}
