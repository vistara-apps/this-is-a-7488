import React from 'react'
import { useApp } from '../context/AppContext'
import { Navigation } from './Navigation'
import { Dashboard } from './Dashboard'
import { LegalGuides } from './LegalGuides'
import { ScriptGenerator } from './ScriptGenerator'
import { RecordIncident } from './RecordIncident'
import { Profile } from './Profile'
import { ErrorDisplay, LoadingSpinner } from './ErrorBoundary'

export const AppShell = ({ variant = 'default' }) => {
  const { currentView, error, clearError, isLoading } = useApp()

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'guides':
        return <LegalGuides />
      case 'scripts':
        return <ScriptGenerator />
      case 'record':
        return <RecordIncident />
      case 'profile':
        return <Profile />
      default:
        return <Dashboard />
    }
  }

  const shellClasses = variant === 'glass' 
    ? 'min-h-screen bg-gradient-to-br from-purple-400 via-blue-500 to-cyan-400 backdrop-blur-sm'
    : 'min-h-screen bg-app-bg'

  return (
    <div className={shellClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-app-primary rounded-app-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">RG</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">RightsGuard</h1>
            </div>
            <div className="text-sm text-gray-600 hidden sm:block">
              Know your rights, stay safe.
            </div>
          </div>
        </header>

        <main className="pb-20">
          <ErrorDisplay 
            error={error} 
            onDismiss={clearError}
          />
          {isLoading && <LoadingSpinner />}
          {renderCurrentView()}
        </main>

        <Navigation />
      </div>
    </div>
  )
}
