import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { OrdersProvider } from "./context/Cartcontext";

createRoot(document.getElementById('root')).render(
  <OrdersProvider>
 <StrictMode>
    <App />
  </StrictMode>,
  </OrdersProvider>
 
)
