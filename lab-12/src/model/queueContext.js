/**
 * Сховище черги замовлень і хуки, які читають його через селектори.
 *
 * QueueStoreContext передає саме сховище Zustand, а не стан. Компоненти
 * не знають про сховище: вони викликають useQueue і useQueueDispatch.
 */

import { createContext, use } from 'react'
import { useStore } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

/** Сховище, яке створює QueueProvider. */
export const QueueStoreContext = createContext(null)

function useQueueStore(hookName) {
  const store = use(QueueStoreContext)
  if (store === null) {
    throw new Error(`${hookName} must be used within a QueueProvider`)
  }
  return store
}

// Селектор щоразу повертає новий об'єкт, тому useShallow порівнює його
// поля, а не посилання на об'єкт.
const selectQueue = (state) => ({
  queue: state.history.present,
  canUndo: state.history.past.length > 0,
  canRedo: state.history.future.length > 0,
})

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const store = useQueueStore('useQueue')
  return useStore(store, useShallow(selectQueue))
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const store = useQueueStore('useQueueDispatch')
  return useStore(store, (state) => state.dispatch)
}
