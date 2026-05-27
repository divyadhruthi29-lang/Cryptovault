import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// Context Providers: These components provide a way to pass data through the component tree
// without having to pass props down manually at every level.
import { CurrencyProvider } from './context/CurrencyContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

// Global styles (Tailwind CSS and custom CSS)
import './index.css'

/**
 * Entry point of the React Application.
 * 
 * 1. ReactDOM.createRoot: Connects React to the real DOM by targeting the <div id="root"> element in index.html.
 * 2. React.StrictMode: A development-only tool that highlights potential problems in an application (e.g., deprecated APIs, unsafe lifecycles).
 * 3. Providers: We wrap our main <App /> component with various providers.
 *    - AuthProvider: Manages user login state globally.
 *    - CurrencyProvider: Manages the selected currency globally.
 *    - BrowserRouter: Enables client-side routing, allowing us to navigate between pages without reloading the browser.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CurrencyProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CurrencyProvider>
    </AuthProvider>
  </React.StrictMode>,
)
