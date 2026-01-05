import { createRoot } from 'react-dom/client'
import './index.css'
import App, { client } from './App.tsx'
import { QueryClientProvider } from '@tanstack/react-query'

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={client}>
            <App />
    </QueryClientProvider>
)
