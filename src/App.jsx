import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { LegalGuides } from './components/LegalGuides'
import { ScriptGenerator } from './components/ScriptGenerator'
import { RecordIncident } from './components/RecordIncident'
import { Profile } from './components/Profile'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}

export default App