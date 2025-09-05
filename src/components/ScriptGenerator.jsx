import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ScriptInput } from './ScriptInput'
import { openaiService, handleApiError } from '../services/api'
import { getStateLegalInfo, getDefaultLegalInfo } from '../data/stateLegalInfo'
import { MessageSquare, Zap, Globe, Crown, AlertCircle } from 'lucide-react'

export const ScriptGenerator = () => {
  const { user, setAppError, clearError } = useApp()
  const [selectedScenario, setSelectedScenario] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const [generatedScript, setGeneratedScript] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [useAI, setUseAI] = useState(false)

  const scenarios = [
    'Traffic Stop',
    'Home Visit',
    'Public Questioning',
    'Search Request',
    'Arrest Situation',
    'ID Request'
  ]

  const languages = ['English', 'Spanish']

  const predefinedScripts = {
    'Traffic Stop': {
      English: "Officer, I understand you've stopped me. I will comply with lawful orders. I'm exercising my right to remain silent. I do not consent to any searches. Am I free to go?",
      Spanish: "Oficial, entiendo que me ha detenido. Cumpliré con órdenes legales. Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Puedo irme?"
    },
    'Home Visit': {
      English: "Officer, may I see your identification and warrant? I'm exercising my right to remain silent. I do not consent to entry or searches. I would like to speak with an attorney.",
      Spanish: "Oficial, ¿puedo ver su identificación y orden judicial? Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a la entrada o registros. Me gustaría hablar con un abogado."
    },
    'Public Questioning': {
      English: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go? I do not consent to any searches.",
      Spanish: "Oficial, estoy ejerciendo mi derecho a permanecer en silencio. ¿Estoy siendo detenido o puedo irme? No consiento a ningún registro."
    }
  }

  const generateAIScript = async () => {
    if (!selectedScenario) return

    setIsGenerating(true)
    clearError()
    
    try {
      let script = ''
      
      if (useAI && user.subscriptionStatus === 'premium') {
        // Use OpenAI API for premium users
        script = await openaiService.generateScript(
          selectedScenario, 
          selectedLanguage, 
          user.currentState
        )
      } else {
        // Use predefined scripts for free users or when AI is disabled
        const stateInfo = getStateLegalInfo(user.currentState) || getDefaultLegalInfo()
        const scenarioKey = selectedScenario.toLowerCase().replace(/\s+/g, '')
        
        script = stateInfo.scriptExamples[scenarioKey] || 
                predefinedScripts[selectedScenario]?.[selectedLanguage] || 
                predefinedScripts[selectedScenario]?.['English'] || 
                "I'm exercising my right to remain silent. I do not consent to searches. Am I free to go?"
      }
      
      setGeneratedScript(script)
    } catch (error) {
      console.error('Error generating script:', error)
      const errorMessage = handleApiError(error, 'Failed to generate script')
      setAppError(errorMessage)
      
      // Fallback to predefined script
      const fallbackScript = predefinedScripts[selectedScenario]?.[selectedLanguage] || 
        predefinedScripts[selectedScenario]?.['English'] || 
        "I'm exercising my right to remain silent. I do not consent to searches."
      setGeneratedScript(fallbackScript)
    } finally {
      setIsGenerating(false)
    }
  }

  const speakScript = () => {
    if ('speechSynthesis' in window && generatedScript) {
      const utterance = new SpeechSynthesisUtterance(generatedScript)
      utterance.lang = selectedLanguage === 'Spanish' ? 'es-ES' : 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  const copyScript = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript)
      // Could add a toast notification here
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center mb-4">
          <MessageSquare className="w-6 h-6 text-app-primary mr-3" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Script Generator</h2>
            <p className="text-gray-600 text-sm mt-1">
              Get ready-to-use responses for police interactions
            </p>
          </div>
        </div>

        {user.subscriptionStatus === 'free' && (
          <div className="bg-blue-50 border border-blue-200 rounded-app-md p-4 mb-4">
            <div className="flex items-start">
              <Crown className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <h3 className="font-medium text-blue-900">Premium Feature</h3>
                <p className="text-sm text-blue-800 mt-1">
                  Upgrade for AI-generated custom scripts and unlimited scenarios.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scenario Selection */}
      <div className="card">
        <h3 className="font-medium text-gray-900 mb-3">Select Scenario</h3>
        <div className="grid grid-cols-2 gap-3">
          {scenarios.map((scenario) => (
            <button
              key={scenario}
              onClick={() => setSelectedScenario(scenario)}
              className={`p-3 rounded-app-md border-2 transition-colors text-sm font-medium ${
                selectedScenario === scenario
                  ? 'border-app-primary bg-blue-50 text-app-primary'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
              disabled={user.subscriptionStatus === 'free' && !predefinedScripts[scenario]}
            >
              {scenario}
              {user.subscriptionStatus === 'free' && !predefinedScripts[scenario] && (
                <Crown className="w-4 h-4 ml-1 inline" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="card">
        <h3 className="font-medium text-gray-900 mb-3">Language</h3>
        <div className="flex gap-3">
          {languages.map((language) => (
            <button
              key={language}
              onClick={() => setSelectedLanguage(language)}
              className={`flex items-center px-4 py-2 rounded-app-md border-2 transition-colors ${
                selectedLanguage === language
                  ? 'border-app-primary bg-blue-50 text-app-primary'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Globe className="w-4 h-4 mr-2" />
              {language}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Script */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-gray-900">Your Script</h3>
          <button
            onClick={generateAIScript}
            disabled={!selectedScenario || isGenerating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <Zap className="w-4 h-4 mr-2" />
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </div>

        <ScriptInput
          value={generatedScript}
          onChange={setGeneratedScript}
          variant={generatedScript ? 'predefined' : 'textarea'}
          onSpeak={speakScript}
          onCopy={copyScript}
          readOnly={!!generatedScript}
        />
      </div>

      {/* Tips */}
      <div className="card bg-gray-50">
        <h3 className="font-medium text-gray-900 mb-3">Tips for Using Scripts</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Practice scripts beforehand so they feel natural</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Speak clearly and calmly</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Don't argue or resist, even if you believe your rights are violated</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Document everything afterwards</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
