import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Статическая сборка: игра всегда одна страница (без роутера)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
