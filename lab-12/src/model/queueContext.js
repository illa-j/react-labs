/**
 * Контексти черги замовлень і хуки, які їх читають.
 *
 * QueueContext          { queue, canUndo, canRedo }
 * QueueDispatchContext  dispatch ред'юсера черги
 *
 * Компоненти читають контексти лише через useQueue і useQueueDispatch:
 * так видно, чого компоненту бракує, коли він рендериться не всередині
 * <QueueProvider>.
 */

import { createContext, use } from 'react'

/** { queue, canUndo, canRedo } з найближчого провайдера. */
export const QueueContext = createContext(null)

/** dispatch ред'юсера черги з найближчого провайдера. */
export const QueueDispatchContext = createContext(null)

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const queue = use(QueueContext)
  if (queue === null) {
    throw new Error('useQueue must be used within a QueueProvider')
  }
  return queue
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const dispatch = use(QueueDispatchContext)
  if (dispatch === null) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return dispatch
}
