import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: 'dark:!bg-zinc-800 dark:!text-zinc-100 !text-sm !font-medium',
          duration: 3000,
        }}
      />
    </BrowserRouter>
  </StrictMode>,
)
