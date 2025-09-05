import React from 'react'
import { Share2, Download, Copy, MapPin, Clock, FileText } from 'lucide-react'

export const ShareCard = ({ card, variant = 'preview' }) => {
  const shareCard = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Incident Documentation',
        text: `Incident recorded on ${new Date(card.timestamp).toLocaleString()}`,
        url: card.shareableLink
      })
    } else {
      // Fallback to copying link
      navigator.clipboard.writeText(card.shareableLink)
      alert('Shareable link copied to clipboard')
    }
  }

  const downloadCard = () => {
    const cardData = {
      id: card.cardId,
      timestamp: card.timestamp,
      details: card.interactionDetails,
      link: card.shareableLink
    }
    
    const dataStr = JSON.stringify(cardData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `incident-card-${card.cardId}.json`
    link.click()
    
    URL.revokeObjectURL(url)
  }

  const copyDetails = () => {
    const details = [
      `Incident Documentation`,
      `Date: ${new Date(card.timestamp).toLocaleString()}`,
      `Type: ${card.interactionDetails.type}`,
      `Duration: ${card.interactionDetails.duration}`,
      `Status: ${card.interactionDetails.status}`,
      `Link: ${card.shareableLink}`
    ].join('\n')
    
    navigator.clipboard.writeText(details)
    alert('Incident details copied to clipboard')
  }

  if (variant === 'generated') {
    return (
      <div className="space-y-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Incident Card Generated</h2>
            <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
              Ready to Share
            </span>
          </div>

          {/* Card Preview */}
          <div className="border-2 border-gray-200 rounded-app-lg p-6 mb-6 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Incident Documentation</h3>
              <div className="text-xs text-gray-600 bg-white px-2 py-1 rounded">
                ID: {card.cardId.slice(-8)}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 text-gray-400 mr-3" />
                <span className="text-gray-700">
                  {new Date(card.timestamp).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center text-sm">
                <FileText className="w-4 h-4 text-gray-400 mr-3" />
                <span className="text-gray-700">
                  {card.interactionDetails.type} - {card.interactionDetails.duration}
                </span>
              </div>

              {card.interactionDetails.location && (
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-gray-700">Location recorded</span>
                </div>
              )}

              <div className="bg-white border border-gray-200 rounded-app-sm p-3 mt-4">
                <div className="text-xs text-gray-600 mb-1">Shareable Link</div>
                <div className="text-sm font-mono text-gray-800 break-all">
                  {card.shareableLink}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={shareCard}
              className="flex items-center justify-center py-3 bg-app-primary text-white rounded-app-md hover:opacity-90 transition-opacity"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            
            <button
              onClick={copyDetails}
              className="flex items-center justify-center py-3 bg-gray-600 text-white rounded-app-md hover:opacity-90 transition-opacity"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Details
            </button>
            
            <button
              onClick={downloadCard}
              className="flex items-center justify-center py-3 bg-app-accent text-white rounded-app-md hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        </div>

        {/* Important Notice */}
        <div className="card bg-yellow-50 border border-yellow-200">
          <h3 className="font-medium text-yellow-900 mb-2">Important</h3>
          <p className="text-sm text-yellow-800 leading-relaxed">
            Keep this incident card safe and share only with trusted contacts or legal counsel. 
            Consider sending copies to multiple trusted parties for backup.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="font-medium text-gray-900 mb-4">Quick Share Preview</h3>
      <div className="border border-gray-200 rounded-app-md p-4 bg-gray-50">
        <div className="text-sm text-gray-600 mb-2">
          Incident from {new Date(card.timestamp).toLocaleDateString()}
        </div>
        <div className="text-xs text-gray-500">
          {card.interactionDetails.type} - {card.interactionDetails.duration}
        </div>
      </div>
    </div>
  )
}