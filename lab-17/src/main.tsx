import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'

// Спершу запускається навчальний сервер (server/browser.ts): без нього на
// запити до /api не було б кому відповісти. Потім <App /> рендериться в
// елемент #root.
async function start() {
  const rootElement = document.getElementById('root')
  if (rootElement === null) {
    throw new Error('Не знайдено елемент #root')
  }
  const { startServer } = await import('../server/browser')
  await startServer()
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

start()
