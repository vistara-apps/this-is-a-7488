import React, { createContext, useContext, useState, useEffect } from 'react'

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
    currentState: ''
  })
  const [location, setLocation] = useState(null)
  const [recordings, setRecordings] = useState([])
  const [incidentCards, setIncidentCards] = useState([])

  // Get user's location on app load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
          // In a real app, you'd reverse geocode to get the state
          // For demo purposes, we'll set a default state
          setUser(prev => ({ ...prev, currentState: 'California' }))
        },
        (error) => {
          console.warn('Location access denied:', error)
          // Fallback to asking user for state
          setUser(prev => ({ ...prev, currentState: 'Unknown' }))
        }
      )
    }
  }, [])

  const addRecording = (recording) => {
    setRecordings(prev => [...prev, recording])
  }

  const addIncidentCard = (card) => {
    setIncidentCards(prev => [...prev, card])
  }

  const upgradeSubscription = () => {
    setUser(prev => ({ ...prev, subscriptionStatus: 'premium' }))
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
    upgradeSubscription
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}