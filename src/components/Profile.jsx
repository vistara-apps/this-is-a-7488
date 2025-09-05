import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { stripeService, subscriptionPlans, formatPrice } from '../services/stripe'
import { handleApiError } from '../services/api'
import { User, Crown, MapPin, Mic, FileText, CreditCard, Star, AlertCircle, CheckCircle } from 'lucide-react'

export const Profile = () => {
  const { user, upgradeSubscription, cancelSubscription, setAppError, clearError, setAppLoading } = useApp()
  const [showPayment, setShowPayment] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('premium')

  const handleUpgrade = async (planType = 'premium') => {
    setIsProcessing(true)
    clearError()
    
    try {
      let result
      
      if (planType === 'lifetime') {
        result = await stripeService.createLifetimePayment(user.userId, user.email)
      } else {
        result = await stripeService.createSubscriptionCheckout(
          subscriptionPlans.premium.id,
          user.userId,
          user.email
        )
      }

      if (result.success) {
        upgradeSubscription({
          customerId: result.customerId,
          subscriptionId: result.subscriptionId || result.paymentId
        })
        alert(`Successfully upgraded to ${planType === 'lifetime' ? 'Lifetime Access' : 'Premium'}!`)
      }
    } catch (error) {
      console.error('Upgrade error:', error)
      const errorMessage = handleApiError(error, 'Failed to process payment')
      setAppError(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCancelSubscription = async () => {
    if (!user.subscriptionId) return
    
    setIsProcessing(true)
    clearError()
    
    try {
      const result = await stripeService.cancelSubscription(user.subscriptionId)
      
      if (result.success) {
        cancelSubscription()
        alert('Subscription cancelled successfully. You will retain access until the end of your billing period.')
      }
    } catch (error) {
      console.error('Cancellation error:', error)
      const errorMessage = handleApiError(error, 'Failed to cancel subscription')
      setAppError(errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  const features = [
    'Unlimited state-specific legal guides',
    'AI-generated custom scripts',
    'Unlimited incident recordings',
    'Secure cloud storage',
    'Priority customer support',
    'Advanced sharing options'
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-app-primary rounded-full flex items-center justify-center mr-4">
            <User size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
            <p className="text-gray-600">Manage your account and subscription</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-app-md">
            <div className="text-2xl font-bold text-gray-900">{recordings.length}</div>
            <div className="text-sm text-gray-600">Recordings</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-app-md">
            <div className="text-2xl font-bold text-gray-900">{incidentCards.length}</div>
            <div className="text-sm text-gray-600">Incident Cards</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-app-md">
            <div className="text-2xl font-bold text-gray-900">{user.currentState || 'Unknown'}</div>
            <div className="text-sm text-gray-600">Current State</div>
          </div>
        </div>
      </div>

      {/* Subscription Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Subscription Status</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            user.subscriptionStatus === 'premium'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {user.subscriptionStatus === 'premium' ? 'Premium' : 'Free'}
          </span>
        </div>

        {user.subscriptionStatus === 'free' && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-app-lg p-6">
            <div className="flex items-center mb-4">
              <Crown className="w-6 h-6 text-purple-600 mr-3" />
              <h4 className="text-lg font-semibold text-purple-900">Upgrade to Premium</h4>
            </div>
            
            <p className="text-purple-800 mb-4">
              Get unlimited access to all features for just $4.99/month
            </p>

            <div className="space-y-2 mb-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-sm text-purple-800">
                  <Star className="w-4 h-4 text-purple-600 mr-2" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleUpgrade}
              disabled={showPayment}
              className="w-full btn-primary flex items-center justify-center disabled:opacity-50"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              {showPayment ? 'Processing...' : 'Upgrade Now - $4.99/month'}
            </button>
          </div>
        )}

        {user.subscriptionStatus === 'premium' && (
          <div className="bg-green-50 border border-green-200 rounded-app-lg p-6">
            <div className="flex items-center mb-3">
              <Crown className="w-6 h-6 text-green-600 mr-3" />
              <h4 className="text-lg font-semibold text-green-900">Premium Active</h4>
            </div>
            <p className="text-green-800">
              You have access to all premium features. Thank you for supporting RightsGuard!
            </p>
          </div>
        )}
      </div>

      {/* Account Settings */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Account Settings</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Current State</span>
            </div>
            <span className="text-gray-600">{user.currentState || 'Not set'}</span>
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center">
              <Mic className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Recordings</span>
            </div>
            <span className="text-gray-600">{recordings.length} saved</span>
          </div>
          
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center">
              <FileText className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Incident Cards</span>
            </div>
            <span className="text-gray-600">{incidentCards.length} created</span>
          </div>
        </div>
      </div>

      {/* Legal Notice */}
      <div className="card bg-gray-50">
        <h3 className="font-medium text-gray-900 mb-3">Important Legal Notice</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          RightsGuard provides educational information and tools. This is not legal advice. 
          Laws vary by jurisdiction and can change. Always consult with a qualified attorney 
          for specific legal situations. Recording laws vary by state - ensure you comply 
          with local laws when using recording features.
        </p>
      </div>
    </div>
  )
}
