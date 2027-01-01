import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/barlow-semi-condensed/600.css'
import '@fontsource/barlow-semi-condensed/700.css'
import '@fontsource/source-sans-3/400.css'
import '@fontsource/source-sans-3/600.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './theme.css'
import App from './App.jsx'
import { DataProvider } from './context/Data.jsx'
import { OrdersProvider } from './context/Orders.jsx'
import { SessionProvider } from './context/Session.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SessionProvider>
        <DataProvider>
          <OrdersProvider>
            <App />
          </OrdersProvider>
        </DataProvider>
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
)
