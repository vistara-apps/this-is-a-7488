import React from 'react'
import { useApp } from '../context/AppContext'
import { Home, Book, MessageSquare, Mic, User } from 'lucide-react'

export const Navigation = () => {
  const { currentView, setCurrentView } = useApp()

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'guides', label: 'Guides', icon: Book },
    { id: 'scripts', label: 'Scripts', icon: MessageSquare },
    { id: 'record', label: 'Record', icon: Mic },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-app-surface border-t border-gray-200 safe-area-bottom">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around py-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`flex flex-col items-center py-2 px-3 rounded-app-sm transition-colors duration-150 ${
                currentView === id
                  ? 'text-app-primary bg-blue-50'
                  : 'text-gray-600 hover:text-app-primary'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}