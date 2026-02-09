import { createRoot } from 'react-dom/client'
import './index.css'
import App, { client } from './App.tsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { LDProvider } from 'launchdarkly-react-client-sdk';

const Client_Id = import.meta.env.VITE_LD_DEV_CLIENT_ID;

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={client}>
      <LDProvider clientSideID={Client_Id}>
        <App />
      </LDProvider>
    </QueryClientProvider>
)
