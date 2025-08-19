'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Check, Star, Zap, Crown } from 'lucide-react'
import toast from 'react-hot-toast'

interface PricingPlan {
  id: string
  name: string
  price: number
  period: string
  description: string
  features: string[]
  popular?: boolean
  icon: React.ComponentType<{ className?: string }>
  color: string
  maxProperties: number
  maxPhotos: number
  analytics: boolean
  prioritySupport: boolean
  featuredListing: boolean
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    period: 'month',
    description: 'Perfect for individual agents getting started',
    icon: Star,
    color: 'bg-blue-500',
    maxProperties: 10,
    maxPhotos: 20,
    analytics: false,
    prioritySupport: false,
    featuredListing: false,
    features: [
      'Up to 10 property listings',
      '20 photos per property',
      'Basic property management',
      'Email support',
      'Standard listing placement',
      'Mobile app access'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    period: 'month',
    description: 'Ideal for growing real estate professionals',
    icon: Zap,
    color: 'bg-purple-500',
    maxProperties: 50,
    maxPhotos: 50,
    analytics: true,
    prioritySupport: true,
    featuredListing: true,
    popular: true,
    features: [
      'Up to 50 property listings',
      '50 photos per property',
      'Advanced analytics & insights',
      'Priority email & phone support',
      'Featured listing placement',
      'Market trend reports',
      'Lead management tools',
      'Custom branding options'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For large agencies and property management companies',
    icon: Crown,
    color: 'bg-yellow-500',
    maxProperties: 200,
    maxPhotos: 100,
    analytics: true,
    prioritySupport: true,
    featuredListing: true,
    features: [
      'Up to 200 property listings',
      '100 photos per property',
      'Advanced analytics & insights',
      '24/7 priority support',
      'Premium featured placement',
      'Comprehensive market reports',
      'Advanced lead management',
      'White-label solutions',
      'API access',
      'Dedicated account manager'
    ]
  }
]

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'month' | 'year'>('month')
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const getDiscountedPrice = (price: number) => {
    if (billingPeriod === 'year') {
      return Math.round(price * 12 * 0.8) // 20% discount for annual
    }
    return price
  }

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId)
    toast.success(`Selected ${pricingPlans.find(p => p.id === planId)?.name} plan`)
  }

  const handleSubscribe = (planId: string) => {
    // Handle subscription logic here
    toast.success(`Subscribed to ${pricingPlans.find(p => p.id === planId)?.name} plan`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Perfect Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Start listing properties and grow your real estate business with our flexible pricing plans. 
            Choose the plan that best fits your needs and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${billingPeriod === 'month' ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'month' ? 'year' : 'month')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingPeriod === 'year' ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingPeriod === 'year' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${billingPeriod === 'year' ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
              <span className="ml-1 text-green-600 font-bold">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative p-8 ${
                plan.popular
                  ? 'ring-2 ring-blue-500 shadow-xl scale-105'
                  : 'shadow-lg hover:shadow-xl transition-shadow'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`inline-flex p-3 rounded-full ${plan.color} text-white mb-4`}>
                  <plan.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">
                    ${getDiscountedPrice(plan.price)}
                  </span>
                  <span className="text-gray-500 ml-1">
                    /{billingPeriod === 'year' ? 'year' : 'month'}
                  </span>
                </div>
                {billingPeriod === 'year' && (
                  <p className="text-sm text-green-600 mt-1">
                    Save ${plan.price * 12 - getDiscountedPrice(plan.price)} per year
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Property Listings:</span>
                  <span className="font-semibold">{plan.maxProperties}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Photos per Property:</span>
                  <span className="font-semibold">{plan.maxPhotos}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Analytics:</span>
                  <span className="font-semibold">{plan.analytics ? 'Included' : 'Basic'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Support:</span>
                  <span className="font-semibold">{plan.prioritySupport ? 'Priority' : 'Email'}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => handleSubscribe(plan.id)}
                className={`w-full py-3 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-gray-900 hover:bg-gray-800'
                }`}
              >
                {selectedPlan === plan.id ? 'Current Plan' : 'Get Started'}
              </Button>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I change my plan anytime?
              </h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated and reflected in your next billing cycle.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept all major credit cards, PayPal, and bank transfers for annual plans. All payments are processed securely through Stripe.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is there a free trial available?
              </h3>
              <p className="text-gray-600">
                Yes, we offer a 14-day free trial on all plans. No credit card required to start your trial.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What happens if I exceed my plan limits?
              </h3>
              <p className="text-gray-600">
                You'll receive a notification when you're close to your limits. You can upgrade your plan or purchase additional credits as needed.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of successful real estate professionals who trust PropertyRental to grow their business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
