import React from 'react'
import { createRoot } from 'react-dom/client'

// Import CSS first to ensure styles are loaded
import './index.css'

console.log('Loading e-commerce app...')

// Import the main e-commerce app
import App from './App.jsx'
console.log('App imported successfully')

const rootElement = document.getElementById('root')
if (rootElement) {
  // Check if React root already exists
  const existingRoot = rootElement._reactRootContainer
  if (existingRoot) {
    // Use existing root to avoid the warning
    existingRoot.render(<App />)
  } else {
    // Create new root if it doesn't exist
    const root = createRoot(rootElement)
    root.render(<App />)
  }
  console.log('E-commerce app rendered successfully')
} else {
  console.error('Root element not found!')
}
