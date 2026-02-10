// app/components/Pricing.tsx
"use client"
import { Check, X, Star } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Perfect for personal finance tracking",
    features: [
      { text: "Basic Income & Expense Tracking", included: true },
      { text: "Up to 3 Projects", included: true },
      { text: "Manual Bill Tracking", included: true },
      { text: "Basic Reports", included: true },
      { text: "AI Tax Insights", included: false },
      { text: "Investment Planning", included: false },
      { text: "Real-time Market Data", included: false },
      { text: "Multiple Income Sources", included: false },
    ],
    cta: "Get Started Free",
    popular: false
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    description: "For freelancers & small businesses",
    features: [
      { text: "Unlimited Income & Expense Tracking", included: true },
      { text: "Unlimited Projects", included: true },
      { text: "Automated Bill Reminders", included: true },
      { text: "Advanced Analytics", included: true },
      { text: "AI Tax Optimization", included: true },
      { text: "Investment Planning", included: true },
      { text: "Real-time Market Data", included: true },
      { text: "Multiple Income Sources", included: true },
    ],
    cta: "Start 14-Day Trial",
    popular: true
  },
  {
    name: "Business",
    price: "₹1,499",
    period: "/month",
    description: "For agencies & growing companies",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Team Members (Up to 5)", included: true },
      { text: "WooCommerce/Shopify Sync", included: true },
      { text: "Custom Reports", included: true },
      { text: "Priority Support", included: true },
      { text: "API Access", included: true },
      { text: "White Label Option", included: true },
      { text: "Dedicated Account Manager", included: true },
    ],
    cta: "Contact Sales",
    popular: false
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding py-20 bg-light">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Start free, upgrade as you grow. No hidden fees, no surprises.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`bg-white rounded-2xl shadow-soft overflow-hidden relative ${
              plan.popular ? 'border-2 border-accent transform scale-105' : 'border border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-0 right-0 bg-accent text-white text-center py-2 text-sm font-medium">
                <Star size={14} className="inline mr-2" />
                Most Popular
              </div>
            )}
            
            <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
              <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-500 ml-2">{plan.period}</span>
              </div>
              <p className="text-gray-600 mb-8">{plan.description}</p>
              
              <Link 
                href="#cta" 
                className={`block text-center py-4 rounded-xl font-medium mb-8 transition-all ${
                  plan.popular 
                    ? 'btn-primary' 
                    : 'border-2 border-gray-300 text-dark hover:border-accent hover:text-accent'
                }`}
              >
                {plan.cta}
              </Link>
              
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    {feature.included ? (
                      <Check size={20} className="text-success mr-3" />
                    ) : (
                      <X size={20} className="text-gray-300 mr-3" />
                    )}
                    <span className={feature.included ? "text-gray-700" : "text-gray-400"}>{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Enterprise */}
      <div className="mt-12 bg-white rounded-2xl p-8 shadow-soft max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Enterprise</h3>
            <p className="text-gray-600 mb-6">
              Custom solutions for large organizations with specific compliance and integration needs.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Check size={20} className="text-success mr-3" />
                <span>Custom integrations & APIs</span>
              </li>
              <li className="flex items-center">
                <Check size={20} className="text-success mr-3" />
                <span>Dedicated infrastructure</span>
              </li>
              <li className="flex items-center">
                <Check size={20} className="text-success mr-3" />
                <span>Advanced security compliance</span>
              </li>
            </ul>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-4">Custom Pricing</div>
            <Link 
              href="mailto:enterprise@fynovo.com" 
              className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-medium hover:bg-primary/90 transition-all"
            >
              Contact Enterprise Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}