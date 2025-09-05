/**
 * Centralized API service layer for RightsGuard
 * Handles all external API integrations
 */

import axios from 'axios'

// API Configuration
const config = {
  openai: {
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    baseURL: 'https://api.openai.com/v1'
  },
  stripe: {
    publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  },
  pinata: {
    apiKey: import.meta.env.VITE_PINATA_API_KEY,
    secretKey: import.meta.env.VITE_PINATA_SECRET_API_KEY,
    baseURL: 'https://api.pinata.cloud'
  },
  geocoding: {
    apiKey: import.meta.env.VITE_GEOCODING_API_KEY
  }
}

/**
 * OpenAI API Service
 */
export const openaiService = {
  /**
   * Generate a legal script using OpenAI
   * @param {string} scenario - The legal scenario
   * @param {string} language - Target language
   * @param {string} state - User's state for state-specific advice
   * @returns {Promise<string>} Generated script
   */
  async generateScript(scenario, language = 'English', state = '') {
    if (!config.openai.apiKey) {
      throw new Error('OpenAI API key not configured')
    }

    try {
      const prompt = `Generate a professional, legally sound script for a ${scenario} scenario in ${language}. 
      ${state ? `Consider laws specific to ${state}.` : ''} 
      The script should:
      1. Assert constitutional rights clearly
      2. Be respectful but firm
      3. Avoid escalation
      4. Be concise and memorable
      5. Include key phrases like "I'm exercising my right to remain silent" and "I do not consent to searches"
      
      Return only the script text, no additional commentary.`

      const response = await axios.post(
        `${config.openai.baseURL}/chat/completions`,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a legal rights advisor helping people understand their constitutional rights during police interactions. Provide clear, accurate, and respectful guidance.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 200,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${config.openai.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data.choices[0].message.content.trim()
    } catch (error) {
      console.error('OpenAI API Error:', error)
      throw new Error('Failed to generate script. Please try again.')
    }
  },

  /**
   * Generate state-specific legal information
   * @param {string} state - The state name
   * @returns {Promise<Object>} Legal information for the state
   */
  async generateStateLegalInfo(state) {
    if (!config.openai.apiKey) {
      throw new Error('OpenAI API key not configured')
    }

    try {
      const prompt = `Provide key legal rights information for ${state} regarding police interactions. Include:
      1. Stop and frisk laws
      2. Vehicle search rights
      3. Home entry requirements
      4. ID requirements
      5. Recording rights
      
      Format as JSON with sections: stopAndFrisk, vehicleSearch, homeEntry, idRequirements, recordingRights.
      Keep each section concise (2-3 sentences max).`

      const response = await axios.post(
        `${config.openai.baseURL}/chat/completions`,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a legal expert providing accurate, state-specific information about constitutional rights during police interactions.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 400,
          temperature: 0.3
        },
        {
          headers: {
            'Authorization': `Bearer ${config.openai.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      )

      const content = response.data.choices[0].message.content.trim()
      return JSON.parse(content)
    } catch (error) {
      console.error('OpenAI API Error:', error)
      throw new Error('Failed to fetch state legal information.')
    }
  }
}

/**
 * Pinata IPFS Service
 */
export const pinataService = {
  /**
   * Upload audio file to IPFS via Pinata
   * @param {Blob} audioBlob - The audio file blob
   * @param {Object} metadata - File metadata
   * @returns {Promise<Object>} IPFS hash and URL
   */
  async uploadAudio(audioBlob, metadata = {}) {
    if (!config.pinata.apiKey || !config.pinata.secretKey) {
      throw new Error('Pinata API keys not configured')
    }

    try {
      const formData = new FormData()
      const fileName = `recording_${Date.now()}.wav`
      formData.append('file', audioBlob, fileName)
      
      const pinataMetadata = JSON.stringify({
        name: fileName,
        keyvalues: {
          app: 'RightsGuard',
          type: 'audio_recording',
          timestamp: new Date().toISOString(),
          ...metadata
        }
      })
      formData.append('pinataMetadata', pinataMetadata)

      const response = await axios.post(
        `${config.pinata.baseURL}/pinning/pinFileToIPFS`,
        formData,
        {
          headers: {
            'pinata_api_key': config.pinata.apiKey,
            'pinata_secret_api_key': config.pinata.secretKey,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      return {
        ipfsHash: response.data.IpfsHash,
        ipfsUrl: `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`,
        pinSize: response.data.PinSize,
        timestamp: response.data.Timestamp
      }
    } catch (error) {
      console.error('Pinata Upload Error:', error)
      throw new Error('Failed to upload recording to secure storage.')
    }
  },

  /**
   * Upload incident card data to IPFS
   * @param {Object} cardData - Incident card data
   * @returns {Promise<Object>} IPFS hash and URL
   */
  async uploadIncidentCard(cardData) {
    if (!config.pinata.apiKey || !config.pinata.secretKey) {
      throw new Error('Pinata API keys not configured')
    }

    try {
      const jsonData = JSON.stringify(cardData, null, 2)
      const blob = new Blob([jsonData], { type: 'application/json' })
      const fileName = `incident_card_${Date.now()}.json`

      const formData = new FormData()
      formData.append('file', blob, fileName)
      
      const pinataMetadata = JSON.stringify({
        name: fileName,
        keyvalues: {
          app: 'RightsGuard',
          type: 'incident_card',
          timestamp: new Date().toISOString()
        }
      })
      formData.append('pinataMetadata', pinataMetadata)

      const response = await axios.post(
        `${config.pinata.baseURL}/pinning/pinFileToIPFS`,
        formData,
        {
          headers: {
            'pinata_api_key': config.pinata.apiKey,
            'pinata_secret_api_key': config.pinata.secretKey,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      return {
        ipfsHash: response.data.IpfsHash,
        ipfsUrl: `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`,
        shareableLink: `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`
      }
    } catch (error) {
      console.error('Pinata Upload Error:', error)
      throw new Error('Failed to upload incident card to secure storage.')
    }
  }
}

/**
 * Geolocation Service
 */
export const geolocationService = {
  /**
   * Get current position
   * @returns {Promise<Object>} Position coordinates
   */
  async getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString()
          })
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      )
    })
  },

  /**
   * Reverse geocode coordinates to get state
   * @param {number} latitude 
   * @param {number} longitude 
   * @returns {Promise<string>} State name
   */
  async getStateFromCoordinates(latitude, longitude) {
    try {
      // Using a free geocoding service (nominatim)
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'RightsGuard/1.0'
          }
        }
      )

      const address = response.data.address
      return address.state || address.region || 'Unknown'
    } catch (error) {
      console.error('Geocoding Error:', error)
      return 'Unknown'
    }
  }
}

/**
 * Error handling utility
 */
export const handleApiError = (error, fallbackMessage = 'An error occurred') => {
  if (error.response) {
    // Server responded with error status
    return error.response.data.message || error.response.data.error || fallbackMessage
  } else if (error.request) {
    // Request made but no response
    return 'Network error. Please check your connection.'
  } else {
    // Something else happened
    return error.message || fallbackMessage
  }
}
