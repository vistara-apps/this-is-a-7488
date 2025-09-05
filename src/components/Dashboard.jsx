import React from 'react'
import { useApp } from '../context/AppContext'
import { Shield, MessageSquare, Mic, MapPin, Star } from 'lucide-react'

export const Dashboard = () => {
  const { user, setCurrentView, recordings, incidentCards } = useApp()

  const quickActions = [
    {
      id: 'guides',
      title: 'Know Your Rights',
      description: 'Essential legal information for your state',
      icon: Shield,
      color: 'bg-app-primary',
      action: () => setCurrentView('guides')
    },
    {
      id: 'scripts',
      title: 'Get Script',
      description: 'Ready-to-use responses for police interactions',
      icon: MessageSquare,
      color: 'bg-app-accent',
      action: () => setCurrentView('scripts')
    },
    {
      id: 'record',
      title: 'Record Incident',
      description: 'One-tap recording and documentation',
      icon: Mic,
      color: 'bg-red-500',
      action: () => setCurrentView('record')
    }
  ]

  const stats = [
    { label: 'Recordings', value: recordings.length },
    { label: 'Incident Cards', value: incidentCards.length },
    { label: 'State', value: user.currentState || 'Unknown' }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Welcome to RightsGuard</h2>
            <p className="text-gray-600 mt-1">Your legal protection toolkit</p>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin size={16} className="mr-1" />
            <span>{user.currentState || 'Location Unknown'}</span>
          </div>
        </div>

        {user.subscriptionStatus === 'free' && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-app-md p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-purple-900">Upgrade to Premium</h3>
                <p className="text-sm text-purple-700 mt-1">
                  Unlock unlimited guides, advanced scripts, and cloud storage
                </p>
              </div>
              <button
                onClick={() => setCurrentView('profile')}
                className="bg-purple-600 text-white px-4 py-2 rounded-app-sm text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                Upgrade
              </button>
            </div>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid gap-4">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={action.action}
              className="card hover:shadow-lg transition-shadow duration-200 text-left w-full p-4"
            >
              <div className="flex items-center">
                <div className={`${action.color} w-12 h-12 rounded-app-md flex items-center justify-center mr-4`}>
                  <action.icon size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{action.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      {(recordings.length > 0 || incidentCards.length > 0) && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recordings.slice(-3).map((recording, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center">
                  <Mic size={16} className="text-gray-400 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Recording</div>
                    <div className="text-xs text-gray-600">{new Date(recording.timestamp).toLocaleString()}</div>
                  </div>
                </div>
                <span className="text-xs text-app-accent font-medium">Saved</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}