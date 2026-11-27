import { useState } from 'react'
import { StopListContext } from './stopListContext.js'

/**
 * Зберігає стоп-лист у стані й передає { stopped, toggle } через
 * StopListContext. На початку стоп-лист порожній і ніде не зберігається.
 */
export default function StopListProvider({ children }) {
  const [stopped, setStopped] = useState([])

  function toggle(name) {
    setStopped((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    )
  }

  return (
    <StopListContext value={{ stopped, toggle }}>{children}</StopListContext>
  )
}
