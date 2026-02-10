// app/components/AICapabilities.tsx
"use client"
import { Brain, Zap, Target, Shield } from 'lucide-react'

export default function AICapabilities() {
  const aiFeatures = [
    {
      icon: <Brain size={24} />,
      title: "Smart Tax Optimization",
      description: "AI analyzes your income to suggest optimal tax regimes and deductions.",
      benefits: ["30% lower tax liability", "Automated GST calculations", "Real-time slab optimization"]
    },
    {
      icon: <Zap size={24} />,
      title: "Investment Recommendations",
      description: "Get personalized investment plans based on your risk profile and goals.",
      benefits: ["AI portfolio allocation", "Market timing insights", "Risk-adjusted returns"]
    },
    {
      icon: <Target size={24} />,
      title: "Expense Intelligence",
      description: "AI identifies spending patterns and suggests optimization opportunities.",
      benefits: ["Unwanted expense detection", "Budget optimization", "Savings predictions"]
    },
    {
      icon: <Shield size={24} />,
      title: "Financial Health Score",
      description: "Get a comprehensive score with improvement recommendations.",
      benefits: ["Real-time health monitoring", "Actionable insights", "Progress tracking"]
    }
  ]

  return (
    <section id="ai" className="section-padding py-20 bg-gradient-to-b from-light to-white">
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent to-secondary text-white px-6 py-3 rounded-full mb-6">
          <Brain size={20} />
          <span className="font-medium">AI-Powered Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Smarter Financial Decisions with AI
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          FYNOVO's AI analyzes your financial data to provide intelligent insights and recommendations.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {aiFeatures.map((feature, index) => (
          <div key={index} className="card group hover:border-accent/30 transition-all duration-300">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="text-accent">
                  {feature.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {feature.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* AI Stats */}
      <div className="mt-16 grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-soft text-center">
          <div className="text-3xl font-bold text-primary mb-2">95%</div>
          <div className="text-gray-600">Accuracy Rate</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft text-center">
          <div className="text-3xl font-bold text-primary mb-2">2.5M+</div>
          <div className="text-gray-600">Data Points Analyzed</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft text-center">
          <div className="text-3xl font-bold text-primary mb-2">24/7</div>
          <div className="text-gray-600">Real-time Processing</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-soft text-center">
          <div className="text-3xl font-bold text-primary mb-2">30%</div>
          <div className="text-gray-600">Avg. Savings Increase</div>
        </div>
      </div>
    </section>
  )
}