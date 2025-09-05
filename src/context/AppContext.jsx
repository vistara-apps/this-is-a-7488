import React, { createContext, useContext, useState, useEffect } from 'react'
import { geolocationService } from '../services/api'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('dashboard')
  const [user, setUser] = useState({
    userId: 'user_' + Date.now(),
    email: '',
    subscriptionStatus: 'free',
    currentState: '',
    customerId: null,
    subscriptionId: null
  })
  const [location, setLocation] = useState(null)
  const [recordings, setRecordings] = useState([])
  const [incidentCards, setIncidentCards] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Get user's location on app load and determine state
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        setIsLoading(true)
        const position = await geolocationService.getCurrentPosition()
        setLocation(position)
        
        // Get state from coordinates
        const state = await geolocationService.getStateFromCoordinates(
          position.latitude, 
          position.longitude
        )
        
        setUser(prev => ({ ...prev, currentState: state }))
      } catch (error) {
        console.warn('Location initialization failed:', error)
        setUser(prev => ({ ...prev, currentState: 'Unknown' }))
        setError('Location access denied. Some features may be limited.')
      } finally {
        setIsLoading(false)
      }
    }

    initializeLocation()
  }, [])

  const addRecording = (recording) => {
    setRecordings(prev => [...prev, recording])
  }

  const addIncidentCard = (card) => {
    setIncidentCards(prev => [...prev, card])
  }

  const upgradeSubscription = (subscriptionData = {}) => {
    setUser(prev => ({ 
      ...prev, 
      subscriptionStatus: 'premium',
      customerId: subscriptionData.customerId || prev.customerId,
      subscriptionId: subscriptionData.subscriptionId || prev.subscriptionId
    }))
  }

  const cancelSubscription = () => {
    setUser(prev => ({ 
      ...prev, 
      subscriptionStatus: 'free',
      subscriptionId: null
    }))
  }

  const updateUserState = (state) => {
    setUser(prev => ({ ...prev, currentState: state }))
  }

  const clearError = () => {
    setError(null)
  }

  const setAppLoading = (loading) => {
    setIsLoading(loading)
  }

  const setAppError = (errorMessage) => {
    setError(errorMessage)
  }

  const value = {
    currentView,
    setCurrentView,
    user,
    setUser,
    location,
    setLocation,
    recordings,
    addRecording,
    incidentCards,
    addIncidentCard,
    upgradeSubscription,
    cancelSubscription,
    updateUserState,
    isLoading,
    setAppLoading,
    error,
    setAppError,
    clearError
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
