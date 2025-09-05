import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { LegalGuideCard } from './LegalGuideCard'
import { getStateLegalInfo, getDefaultLegalInfo, getAvailableStates } from '../data/stateLegalInfo'
import { openaiService, handleApiError } from '../services/api'
import { Shield, Car, Home, Building, AlertTriangle, Crown, RefreshCw, AlertCircle, MapPin } from 'lucide-react'

export const LegalGuides = () => {
  const { user, setAppError, clearError, updateUserState } = useApp()
  const [selectedGuide, setSelectedGuide] = useState(null)
  const [stateLegalInfo, setStateLegalInfo] = useState(null)
  const [isLoadingStateInfo, setIsLoadingStateInfo] = useState(false)
  const [selectedState, setSelectedState] = useState(user.currentState || '')

  const guides = [
    {
      id: 'traffic-stop',
      title: 'Traffic Stops',
      icon: Car,
      summary: 'Your rights during vehicle stops and searches',
      details: {
        'Your Rights': [
          'You have the right to remain silent',
          'You are only required to provide license, registration, and insurance',
          'You can refuse consent to search your vehicle',
          'You have the right to ask if you are free to leave'
        ],
        'What to Do': [
          'Pull over safely and turn off the engine',
          'Keep your hands visible on the steering wheel',
          'Be polite and calm',
          'Ask for the reason for the stop'
        ],
        'What NOT to Do': [
          'Do not argue or resist',
          'Do not reach for anything without permission',
          'Do not consent to searches',
          'Do not answer questions beyond required information'
        ]
      },
      state: user.currentState
    },
    {
      id: 'home-visits',
      title: 'Home Visits',
      icon: Home,
      summary: 'Police visits to your residence',
      details: {
        'Your Rights': [
          'Police need a warrant to enter your home in most cases',
          'You can refuse entry without a warrant',
          'You have the right to see the warrant',
          'You can remain silent'
        ],
        'What to Do': [
          'Ask to see identification and warrant',
          'Step outside and close the door behind you',
          'Ask what they want to discuss',
          'Request to call an attorney'
        ],
        'Exceptions': [
          'Hot pursuit of a suspect',
          'Preventing destruction of evidence',
          'Emergency situations',
          'Plain view doctrine'
        ]
      },
      state: user.currentState
    },
    {
      id: 'public-encounters',
      title: 'Public Encounters',
      icon: Building,
      summary: 'Interactions in public spaces',
      details: {
        'Your Rights': [
          'You have the right to remain silent',
          'You can ask if you are free to leave',
          'You can refuse to consent to searches',
          'You have the right to record (in most states)'
        ],
        'Stop vs. Detention': [
          'Police can approach and ask questions voluntarily',
          'You are not required to answer questions',
          'Detention requires reasonable suspicion',
          'Arrest requires probable cause'
        ],
        'ID Requirements': [
          'Some states require ID only if arrested',
          'Stop and identify laws vary by state',
          'Always check your local laws',
          'Consult current ' + user.currentState + ' statutes'
        ]
      },
      state: user.currentState
    }
  ]

  // Load state-specific legal information
  useEffect(() => {
    const loadStateLegalInfo = async () => {
      if (!user.currentState || user.currentState === 'Unknown') {
        setStateLegalInfo(getDefaultLegalInfo())
        return
      }

      const stateInfo = getStateLegalInfo(user.currentState)
      if (stateInfo) {
        setStateLegalInfo(stateInfo)
      } else if (user.subscriptionStatus === 'premium') {
        // Try to generate state-specific info using AI for premium users
        setIsLoadingStateInfo(true)
        try {
          const aiGeneratedInfo = await openaiService.generateStateLegalInfo(user.currentState)
          setStateLegalInfo({
            state: user.currentState,
            rightsSummary: `State-specific rights information for ${user.currentState}`,
            interactionProtocols: [
              'Remain calm and respectful',
              'Keep hands visible',
              'State: "I am exercising my right to remain silent"',
              'Do not consent to searches',
              'Ask: "Am I free to go?"'
            ],
            scriptExamples: {
              trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to searches.",
              homeVisit: "Officer, I need to see a warrant. I'm exercising my right to remain silent.",
              publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained?"
            },
            specificLaws: aiGeneratedInfo
          })
        } catch (error) {
          console.error('Failed to generate state info:', error)
          setStateLegalInfo(getDefaultLegalInfo())
          setAppError(handleApiError(error, 'Failed to load state-specific information'))
        } finally {
          setIsLoadingStateInfo(false)
        }
      } else {
        setStateLegalInfo(getDefaultLegalInfo())
      }
    }

    loadStateLegalInfo()
  }, [user.currentState, user.subscriptionStatus])

  const handleStateChange = (newState) => {
    setSelectedState(newState)
    updateUserState(newState)
  }

  if (selectedGuide) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedGuide(null)}
          className="text-app-primary font-medium"
        >
          ← Back to Guides
        </button>
        <LegalGuideCard guide={selectedGuide} variant="detailed" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center mb-4">
          <Shield className="w-6 h-6 text-app-primary mr-3" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Legal Guides</h2>
            <p className="text-gray-600 text-sm mt-1">
              Know your rights in {user.currentState || 'your state'}
            </p>
          </div>
        </div>

        {user.subscriptionStatus === 'free' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-app-md p-4 mb-4">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-medium text-yellow-900">Free Version Limitations</h3>
                <p className="text-sm text-yellow-800 mt-1">
                  Upgrade to Premium for state-specific details, unlimited access, and regular updates.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {guides.map((guide) => (
          <LegalGuideCard
            key={guide.id}
            guide={guide}
            variant="summary"
            onClick={() => setSelectedGuide(guide)}
          />
        ))}
      </div>

      <div className="card bg-gray-50">
        <h3 className="font-medium text-gray-900 mb-2">Important Notice</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          This information is for educational purposes only and does not constitute legal advice. 
          Laws vary by jurisdiction and can change. Always consult with a qualified attorney for 
          specific legal situations.
        </p>
      </div>
    </div>
  )
}
