import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Loading } from '@/components/loading.tsx'

import './globals.ts'
import './index.css'

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<Loading />}>
      <App />
    </Suspense>
  </StrictMode>,
)
