// app/components/FeaturesShowcase.tsx
'use client'

import { useState } from 'react'
import { 
  LayoutDashboard, 
  TrendingUp, 
  TrendingDown,
  Briefcase,
  FileText,
  Bell,
  PieChart,
  Gem,
  Calculator,
  Settings,
  ArrowRight
} from 'lucide-react'

const features = [
  {
    id: 'dashboard',
    icon: <LayoutDashboard size={24} />,
    title: "Dashboard",
    description: "One-screen financial overview with cashflow, spending analysis, and net worth tracking.",
    color: "bg-blue-500",
    data: {
      totalRevenue: "₹2,67,917",
      netProfit: "₹2,66,899",
      savings: "₹48,766"
    }
  },
  {
    id: 'income',
    icon: <TrendingUp size={24} />,
    title: "Income Tracking",
    description: "Track multiple income sources with detailed categorization and analytics.",
    color: "bg-green-500",
    data: {
      totalIncome: "₹3,20,105",
      highestSource: "WooCommerce",
      connectedSources: "2"
    }
  },
  {
    id: 'expenditure',
    icon: <TrendingDown size={24} />,
    title: "Expenditure Tracking",
    description: "Categorize and control expenses with smart budgeting and insights.",
    color: "bg-red-500",
    data: {
      totalExpenses: "₹5,93,740",
      records: "100",
      highestCategory: "Operating Expenses"
    }
  },
  {
    id: 'profit-loss',
    icon: <PieChart size={24} />,
    title: "Profit & Loss",
    description: "Visual analysis of financial health with performance highlights.",
    color: "bg-purple-500",
    data: {
      successRate: "8%",
      avgMargin: "8.3%",
      profitableMonths: "1/12"
    }
  },
  {
    id: 'projects',
    icon: <Briefcase size={24} />,
    title: "Project Management",
    description: "Separate finances per project with budget tracking and progress monitoring.",
    color: "bg-amber-500",
    data: {
      activeProjects: "4",
      totalBudget: "₹1,05,677",
      avgProgress: "25%"
    }
  },
  {
    id: 'due-book',
    icon: <FileText size={24} />,
    title: "Due Book",
    description: "Track loans given/received, balances, EMIs with due date reminders.",
    color: "bg-indigo-500",
    data: {
      totalBorrow: "₹234",
      totalLend: "₹5,167",
      netPosition: "Surplus"
    }
  },
  {
    id: 'bills',
    icon: <Bell size={24} />,
    title: "Bills & Reminders",
    description: "Automated bill tracking with payment reminders and budget alerts.",
    color: "bg-pink-500",
    data: {
      pendingBills: "₹20,083",
      upcoming: "4",
      totalVolume: "6"
    }
  },
  {
    id: 'investments',
    icon: <TrendingUp size={24} />,
    title: "Investments",
    description: "AI-powered investment planning with portfolio tracking.",
    color: "bg-emerald-500",
    data: {
      totalInvested: "₹15,001",
      monthlyAllocation: "₹9,000",
      riskProfile: "Low"
    }
  },
  {
    id: 'assets',
    icon: <Gem size={24} />,
    title: "Asset Management",
    description: "Track gold, silver, real estate with real-time market data.",
    color: "bg-yellow-500",
    data: {
      portfolioValue: "₹22,236",
      totalReturn: "1.07%",
      assets: "2"
    }
  },
  {
    id: 'tax',
    icon: <Calculator size={24} />,
    title: "Tax Center",
    description: "AI tax slab generator with GST management and optimization.",
    color: "bg-cyan-500",
    data: {
      annualIncome: "₹32,53,443",
      taxRegime: "New",
      gstTurnover: "₹0"
    }
  }
]

export default function FeaturesShowcase() {
  const [activeFeature, setActiveFeature] = useState(features[0])

  return (
    <section id="features" className="section-padding py-20 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Everything You Need for Financial Control
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          From daily expenses to complex investments, FYNOVO has you covered with comprehensive tools.
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Features List */}
        <div className="lg:col-span-1 space-y-4">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveFeature(feature)}
              className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                activeFeature.id === feature.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-light hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  activeFeature.id === feature.id ? 'bg-white/20' : feature.color + '/10'
                }`}>
                  <div className={activeFeature.id === feature.id ? 'text-white' : feature.color}>
                    {feature.icon}
                  </div>
                </div>
                <div>
                  <h3 className={`font-semibold text-lg ${
                    activeFeature.id === feature.id ? 'text-white' : 'text-primary'
                  }`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm mt-1 ${
                    activeFeature.id === feature.id ? 'text-white/80' : 'text-gray-600'
                  }`}>
                    {feature.description.substring(0, 60)}...
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        {/* Feature Details */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeFeature.color}/10`}>
                    <div className={activeFeature.color}>
                      {activeFeature.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-primary">{activeFeature.title}</h3>
                </div>
                <p className="text-gray-600">{activeFeature.description}</p>
              </div>
            </div>
            
            {/* Feature Data */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {Object.entries(activeFeature.data).map(([key, value]) => (
                <div key={key} className="bg-light p-4 rounded-xl">
                  <div className="text-sm text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                  <div className="text-xl font-bold mt-1">{value}</div>
                </div>
              ))}
            </div>
            
            {/* Feature Preview */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">{activeFeature.title} Preview</h4>
                <div className="text-sm text-accent flex items-center space-x-1">
                  <span>Live Demo</span>
                  <ArrowRight size={16} />
                </div>
              </div>
              
              {/* Mini Preview */}
              <div className="bg-white p-4 rounded-lg shadow-inner">
                <div className="space-y-3">
                  {Object.entries(activeFeature.data).slice(0, 2).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full w-${Math.floor(Math.random() * 30) + 70}% ${activeFeature.color} rounded-full`}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}