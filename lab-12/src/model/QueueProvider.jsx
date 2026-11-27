import { useState } from 'react'
import { createStore } from 'zustand/vanilla'
import { loadOrders } from '../data/orders.js'
import { QueueStoreContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

// Створюється один раз, під час імпорту: у кожному сховищі провайдер
// використовує той самий ред'юсер.
const undoableQueue = withUndo(queueReducer)

/**
 * Створює одне сховище Zustand на кожен провайдер і передає його через
 * контекст. Сховище живе, поки провайдер на сторінці.
 */
export default function QueueProvider({ children }) {
  const [store] = useState(() =>
    createStore((set) => ({
      history: createHistory(createInitialState(loadOrders())),
      dispatch: (action) =>
        set((state) => ({
          history: undoableQueue(state.history, action),
        })),
    })),
  )

  return <QueueStoreContext value={store}>{children}</QueueStoreContext>
}
