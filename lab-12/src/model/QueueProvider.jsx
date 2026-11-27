import { useReducer } from 'react'
import { loadOrders } from '../data/orders.js'
import { QueueContext, QueueDispatchContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

// Створюється один раз, під час імпорту: у кожному рендері провайдер
// отримує той самий ред'юсер.
const undoableQueue = withUndo(queueReducer)

/**
 * Зберігає чергу замовлень і надає її компонентам через контексти.
 * children створює App, тому зміна черги не рендерить їх усі.
 */
export default function QueueProvider({ children }) {
  const [history, dispatch] = useReducer(undoableQueue, null, () =>
    createHistory(createInitialState(loadOrders())),
  )

  return (
    <QueueContext
      value={{
        queue: history.present,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
      }}
    >
      <QueueDispatchContext value={dispatch}>{children}</QueueDispatchContext>
    </QueueContext>
  )
}
