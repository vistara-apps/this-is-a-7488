import React, { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { RecordButton } from './RecordButton'
import { ShareCard } from './ShareCard'
import { pinataService, handleApiError } from '../services/api'
import { Mic, Square, MapPin, Clock, FileText, Shield, Upload, AlertCircle } from 'lucide-react'

export const RecordIncident = () => {
  const { user, location, addRecording, addIncidentCard, setAppError, clearError, setAppLoading } = useApp()
  const [isRecording, setIsRecording] = useState(false)
  const [currentRecording, setCurrentRecording] = useState(null)
  const [showIncidentCard, setShowIncidentCard] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const mediaRecorderRef = useRef(null)
  const timerRef = useRef(null)
  const audioChunksRef = useRef([])

  const startRecording = async () => {
    try {
      clearError()
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      
      audioChunksRef.current = []
      
      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }
      
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        
        // Create local URL for immediate playback
        const audioUrl = URL.createObjectURL(audioBlob)
        
        const recording = {
          recordingId: 'rec_' + Date.now(),
          userId: user.userId,
          timestamp: new Date().toISOString(),
          location: location,
          audioFilePath: audioUrl,
          audioBlob: audioBlob, // Store blob for IPFS upload
          status: 'local',
          duration: recordingTime
        }
        
        setCurrentRecording(recording)
        addRecording(recording)
        
        // Upload to IPFS if user is premium
        if (user.subscriptionStatus === 'premium') {
          await uploadToIPFS(recording, audioBlob)
        }
        
        // Stop all tracks to free up the microphone
        stream.getTracks().forEach(track => track.stop())
      }
      
      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)
      
    } catch (error) {
      console.error('Error starting recording:', error)
      alert('Unable to access microphone. Please check permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }

  const uploadToIPFS = async (recording, audioBlob) => {
    setIsUploading(true)
    try {
      const metadata = {
        userId: user.userId,
        timestamp: recording.timestamp,
        location: recording.location,
        duration: recording.duration
      }

      const result = await pinataService.uploadAudio(audioBlob, metadata)
      
      // Update recording with IPFS information
      const updatedRecording = {
        ...recording,
        ipfsHash: result.ipfsHash,
        ipfsUrl: result.ipfsUrl,
        status: 'uploaded'
      }
      
      setCurrentRecording(updatedRecording)
      
      // Update the recording in the recordings array
      // Note: In a real app, you'd want to update this more efficiently
      
    } catch (error) {
      console.error('IPFS Upload Error:', error)
      const errorMessage = handleApiError(error, 'Failed to upload to secure storage')
      setAppError(errorMessage)
    } finally {
      setIsUploading(false)
    }
  }

  const createIncidentCard = async () => {
    if (!currentRecording) return

    const card = {
      cardId: 'card_' + Date.now(),
      userId: user.userId,
      recordingId: currentRecording.recordingId,
      timestamp: currentRecording.timestamp,
      interactionDetails: {
        location: currentRecording.location,
        duration: formatTime(currentRecording.duration),
        type: 'Audio Recording',
        status: currentRecording.status === 'uploaded' ? 'Securely Stored' : 'Locally Stored',
        ipfsUrl: currentRecording.ipfsUrl || null
      },
      shareableLink: currentRecording.ipfsUrl || `#incident/${currentRecording.recordingId}`
    }

    // Upload incident card to IPFS if premium user
    if (user.subscriptionStatus === 'premium') {
      try {
        setIsUploading(true)
        const ipfsResult = await pinataService.uploadIncidentCard(card)
        card.ipfsHash = ipfsResult.ipfsHash
        card.shareableLink = ipfsResult.shareableLink
      } catch (error) {
        console.error('Failed to upload incident card to IPFS:', error)
        // Continue with local storage
      } finally {
        setIsUploading(false)
      }
    }

    addIncidentCard(card)
    setShowIncidentCard(true)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (showIncidentCard && currentRecording) {
    const card = {
      cardId: 'card_' + Date.now(),
      timestamp: currentRecording.timestamp,
      interactionDetails: {
        location: currentRecording.location,
        duration: formatTime(currentRecording.duration),
        type: 'Audio Recording',
        status: 'Documented'
      },
      shareableLink: `#incident/${currentRecording.recordingId}`
    }

    return (
      <div className="space-y-4">
        <button
          onClick={() => setShowIncidentCard(false)}
          className="text-app-primary font-medium"
        >
          ← Back to Recording
        </button>
        <ShareCard card={card} variant="generated" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center mb-4">
          <Mic className="w-6 h-6 text-red-500 mr-3" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Record Incident</h2>
            <p className="text-gray-600 text-sm mt-1">
              Discreet audio recording and documentation
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-app-md p-4 mb-6">
          <div className="flex items-start">
            <Shield className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-900">Important Notice</h3>
              <p className="text-sm text-yellow-800 mt-1">
                Check your local laws regarding recording. Some states require two-party consent. 
                Use this feature responsibly and legally.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recording Status */}
      <div className="card text-center">
        <div className="mb-6">
          <RecordButton
            variant={isRecording ? 'active' : 'inactive'}
            onClick={isRecording ? stopRecording : startRecording}
            size="large"
          />
        </div>

        {isRecording && (
          <div className="space-y-4">
            <div className="flex items-center justify-center text-red-600">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse-record mr-2" />
              <span className="font-medium">Recording in progress</span>
            </div>
            <div className="text-2xl font-mono text-gray-900">
              {formatTime(recordingTime)}
            </div>
          </div>
        )}

        {!isRecording && !currentRecording && (
          <div className="text-gray-600">
            <p className="font-medium mb-2">Tap to start recording</p>
            <p className="text-sm">Audio will be saved securely on your device</p>
          </div>
        )}

        {currentRecording && !isRecording && (
          <div className="space-y-4">
            <div className="text-green-600 font-medium">
              Recording completed successfully
            </div>
            <div className="bg-gray-50 rounded-app-md p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-600">Duration: {formatTime(currentRecording.duration)}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-600">
                    {location ? 'Location saved' : 'No location'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {currentRecording && !isRecording && (
        <div className="card">
          <h3 className="font-medium text-gray-900 mb-4">Next Steps</h3>
          <div className="space-y-3">
            <button
              onClick={createIncidentCard}
              className="w-full flex items-center justify-center py-3 bg-app-primary text-white rounded-app-md hover:opacity-90 transition-opacity"
            >
              <FileText className="w-5 h-5 mr-2" />
              Create Incident Card
            </button>
            
            <button
              onClick={() => {
                setCurrentRecording(null)
                setRecordingTime(0)
              }}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-app-md hover:bg-gray-200 transition-colors"
            >
              Start New Recording
            </button>
          </div>
        </div>
      )}

      {/* Recording Tips */}
      <div className="card bg-gray-50">
        <h3 className="font-medium text-gray-900 mb-3">Recording Tips</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Keep your phone easily accessible but discreet</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Announce you are recording if legally required</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Speak clearly and state key details</span>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 bg-app-accent rounded-full mt-2 mr-3" />
            <span>Continue recording until the interaction ends</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
