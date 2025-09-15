import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";  // 👈 important

import App from './App.jsx'
import { UserProvider } from './contexts/UserContext.jsx';

import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 👈 Import Router


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>  {/* 👈 Wrap everything in Router */}
      <UserProvider>  {/* 👈 Wrap entire app */}
        <App />
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
