import React from 'react'
import { ChevronRight } from 'lucide-react'

export const LegalGuideCard = ({ guide, variant = 'summary', onClick }) => {
  if (variant === 'detailed') {
    return (
      <div className="card">
        <div className="flex items-center mb-6">
          <guide.icon className="w-8 h-8 text-app-primary mr-3" />
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">{guide.title}</h2>
            <p className="text-gray-600">{guide.summary}</p>
          </div>
        </div>

        <div className="space-y-6">
          {Object.entries(guide.details).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-lg font-medium text-gray-900 mb-3">{section}</h3>
              <ul className="space-y-2">
                {items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-app-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={onClick}
      className="card hover:shadow-lg transition-shadow duration-200 text-left w-full"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <guide.icon className="w-6 h-6 text-app-primary mr-3" />
          <div>
            <h3 className="font-medium text-gray-900">{guide.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{guide.summary}</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </div>
    </button>
  )
}