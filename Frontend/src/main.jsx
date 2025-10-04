import React from "react"
import ReactDOM from "react-dom/client"
import AppRouter from "./router/AppRouter"
import "./styles/globals.css"
import { FormProvider } from "./context/FormContext"
import { ThemeProvider } from "./context/ThemeContext"

// Performance optimization: Use createRoot with concurrent features
const root = ReactDOM.createRoot(document.getElementById("root"))

// Preload critical resources
const preloadCriticalResources = () => {
  // Preload critical CSS
  const link = document.createElement('link')
  link.rel = 'preload'
  link.href = '/src/styles/globals.css'
  link.as = 'style'
  document.head.appendChild(link)
}

// Initialize performance optimizations
preloadCriticalResources()

root.render(
  <React.StrictMode>
    <ThemeProvider>
      <FormProvider>
        <AppRouter />
      </FormProvider>
    </ThemeProvider>
  </React.StrictMode>
)
