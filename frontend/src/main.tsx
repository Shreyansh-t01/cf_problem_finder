import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { LoadingProvider } from './LoadingContext.tsx'
import { UsernameProvider } from './UserContext.tsx'
import { ResponseProvider } from './aiResponseContext.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <LoadingProvider>
      <UsernameProvider>
        <ResponseProvider>
<App />

        </ResponseProvider>
           
      </UsernameProvider>
       
    </LoadingProvider>
     
    </BrowserRouter>
   
  </StrictMode>,
)
