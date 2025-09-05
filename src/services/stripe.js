/**
 * Stripe Payment Service for RightsGuard
 * Handles subscription management and payments
 */

import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

let stripePromise = null

/**
 * Get Stripe instance
 */
const getStripe = () => {
  if (!stripePromise) {
    if (!stripePublishableKey) {
      throw new Error('Stripe publishable key not configured')
    }
    stripePromise = loadStripe(stripePublishableKey)
  }
  return stripePromise
}

/**
 * Stripe Service
 */
export const stripeService = {
  /**
   * Create a subscription checkout session
   * @param {string} priceId - Stripe price ID for the subscription
   * @param {string} userId - User ID
   * @param {string} email - User email
   * @returns {Promise<void>} Redirects to Stripe checkout
   */
  async createSubscriptionCheckout(priceId, userId, email) {
    try {
      const stripe = await getStripe()
      
      // In a real app, this would call your backend to create a checkout session
      // For demo purposes, we'll simulate the checkout process
      const checkoutSession = {
        id: 'cs_' + Date.now(),
        url: '#checkout-simulation'
      }

      // Simulate checkout redirect
      return new Promise((resolve, reject) => {
        // Show a modal or redirect to a checkout simulation
        const confirmed = window.confirm(
          `Upgrade to RightsGuard Premium for $4.99/month?\n\n` +
          `Features included:\n` +
          `• Unlimited state-specific legal guides\n` +
          `• AI-generated custom scripts\n` +
          `• Unlimited incident recordings\n` +
          `• Secure cloud storage\n` +
          `• Priority customer support`
        )

        if (confirmed) {
          // Simulate successful payment
          setTimeout(() => {
            resolve({
              success: true,
              subscriptionId: 'sub_' + Date.now(),
              customerId: 'cus_' + Date.now()
            })
          }, 1000)
        } else {
          reject(new Error('Payment cancelled by user'))
        }
      })
    } catch (error) {
      console.error('Stripe Checkout Error:', error)
      throw new Error('Failed to initiate payment process')
    }
  },

  /**
   * Create a one-time payment for lifetime access
   * @param {string} userId - User ID
   * @param {string} email - User email
   * @returns {Promise<Object>} Payment result
   */
  async createLifetimePayment(userId, email) {
    try {
      const stripe = await getStripe()
      
      // Simulate one-time payment
      const confirmed = window.confirm(
        `Purchase RightsGuard Lifetime Access for $49.99?\n\n` +
        `One-time payment includes:\n` +
        `• All Premium features forever\n` +
        `• No monthly fees\n` +
        `• Priority support\n` +
        `• Future feature updates`
      )

      if (confirmed) {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              success: true,
              paymentId: 'pi_' + Date.now(),
              customerId: 'cus_' + Date.now(),
              type: 'lifetime'
            })
          }, 1000)
        })
      } else {
        throw new Error('Payment cancelled by user')
      }
    } catch (error) {
      console.error('Stripe Payment Error:', error)
      throw new Error('Failed to process payment')
    }
  },

  /**
   * Cancel subscription
   * @param {string} subscriptionId - Stripe subscription ID
   * @returns {Promise<Object>} Cancellation result
   */
  async cancelSubscription(subscriptionId) {
    try {
      // In a real app, this would call your backend to cancel the subscription
      const confirmed = window.confirm(
        'Are you sure you want to cancel your Premium subscription?\n\n' +
        'You will lose access to Premium features at the end of your billing period.'
      )

      if (confirmed) {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              success: true,
              cancelled: true,
              endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
            })
          }, 500)
        })
      } else {
        throw new Error('Cancellation cancelled by user')
      }
    } catch (error) {
      console.error('Stripe Cancellation Error:', error)
      throw new Error('Failed to cancel subscription')
    }
  },

  /**
   * Get subscription status
   * @param {string} customerId - Stripe customer ID
   * @returns {Promise<Object>} Subscription status
   */
  async getSubscriptionStatus(customerId) {
    try {
      // In a real app, this would call your backend to get subscription status
      // For demo purposes, return mock data
      return {
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        cancelAtPeriodEnd: false,
        plan: {
          id: 'price_premium',
          nickname: 'Premium',
          amount: 499, // $4.99 in cents
          currency: 'usd',
          interval: 'month'
        }
      }
    } catch (error) {
      console.error('Stripe Status Error:', error)
      throw new Error('Failed to get subscription status')
    }
  },

  /**
   * Update payment method
   * @param {string} customerId - Stripe customer ID
   * @returns {Promise<void>} Redirects to customer portal
   */
  async updatePaymentMethod(customerId) {
    try {
      // In a real app, this would create a customer portal session
      alert('In a real app, this would redirect to Stripe Customer Portal to update payment methods.')
      return Promise.resolve()
    } catch (error) {
      console.error('Stripe Update Error:', error)
      throw new Error('Failed to update payment method')
    }
  }
}

/**
 * Subscription plans configuration
 */
export const subscriptionPlans = {
  premium: {
    id: 'price_premium',
    name: 'Premium',
    price: 4.99,
    currency: 'USD',
    interval: 'month',
    features: [
      'Unlimited state-specific legal guides',
      'AI-generated custom scripts',
      'Unlimited incident recordings',
      'Secure cloud storage',
      'Priority customer support',
      'Advanced sharing options'
    ]
  },
  lifetime: {
    id: 'price_lifetime',
    name: 'Lifetime Access',
    price: 49.99,
    currency: 'USD',
    interval: 'one-time',
    features: [
      'All Premium features forever',
      'No monthly fees',
      'Priority support',
      'Future feature updates',
      'Exclusive beta access'
    ]
  }
}

/**
 * Utility functions
 */
export const formatPrice = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount)
}

export const isSubscriptionActive = (status) => {
  return ['active', 'trialing'].includes(status)
}

export const isSubscriptionCancelled = (status, cancelAtPeriodEnd) => {
  return status === 'cancelled' || cancelAtPeriodEnd
}
