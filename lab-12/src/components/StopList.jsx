import { useStopList } from '../model/stopListContext.js'
import StopListPanel from './StopListPanel.jsx'

/**
 * Контейнер стоп-листа: бере { stopped, toggle } з контексту й передає
 * панелі пропсами.
 */
export default function StopList() {
  const { stopped, toggle } = useStopList()

  return <StopListPanel stopped={stopped} onToggle={toggle} />
}
