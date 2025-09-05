import React from 'react'
import { Volume2, Copy, Edit3 } from 'lucide-react'

export const ScriptInput = ({ 
  value, 
  onChange, 
  variant = 'textarea', 
  onSpeak, 
  onCopy, 
  readOnly = false 
}) => {
  if (variant === 'predefined' && value) {
    return (
      <div className="space-y-4">
        <div className="bg-gray-50 border-2 border-gray-200 rounded-app-md p-4">
          <p className="text-gray-900 leading-relaxed">{value}</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={onSpeak}
            className="flex items-center px-4 py-2 bg-app-accent text-white rounded-app-md hover:opacity-90 transition-opacity"
          >
            <Volume2 className="w-4 h-4 mr-2" />
            Speak
          </button>
          <button
            onClick={onCopy}
            className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-app-md hover:opacity-90 transition-opacity"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </button>
          <button
            onClick={() => onChange('')}
            className="flex items-center px-4 py-2 bg-app-primary text-white rounded-app-md hover:opacity-90 transition-opacity"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Your custom script will appear here, or you can write your own..."
        className="w-full h-32 p-4 border-2 border-gray-200 rounded-app-md resize-none focus:border-app-primary focus:outline-none"
        readOnly={readOnly}
      />
      
      {value && (
        <div className="flex gap-3">
          <button
            onClick={onSpeak}
            className="flex items-center px-4 py-2 bg-app-accent text-white rounded-app-md hover:opacity-90 transition-opacity"
          >
            <Volume2 className="w-4 h-4 mr-2" />
            Speak
          </button>
          <button
            onClick={onCopy}
            className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-app-md hover:opacity-90 transition-opacity"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </button>
        </div>
      )}
    </div>
  )
}