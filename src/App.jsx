import React from 'react'
import { AppShell } from './components/AppShell'
import { AppProvider } from './context/AppContext'
import { ErrorBoundary } from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  )
}

export default App
