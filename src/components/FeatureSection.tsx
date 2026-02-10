// app/components/FeaturesSection.tsx
import { 
  Wallet, 
  CreditCard, 
  PieChart, 
  Calendar, 
  TrendingUp, 
  FileText,
  Users,
  ArrowRight,
  Shield
} from 'lucide-react'
import Link from 'next/link'

const features = [
  {
    icon: <Wallet size={24} />,
    title: "Income Tracking",
    description: "Track multiple income sources with automatic categorization"
  },
  {
    icon: <CreditCard size={24} />,
    title: "Expense Management",
    description: "Control spending with smart budgeting and insights"
  },
  {
    icon: <PieChart size={24} />,
    title: "Profit & Loss",
    description: "Clear visualization of your financial performance"
  },
  {
    icon: <Calendar size={24} />,
    title: "Bill Reminders",
    description: "Never miss payments with automated reminders"
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Investment Tracking",
    description: "Monitor and optimize your investment portfolio"
  },
  {
    icon: <FileText size={24} />,
    title: "Tax Planning",
    description: "Stay ahead of tax obligations with clear insights"
  },
  {
    icon: <Users size={24} />,
    title: "Family Sharing",
    description: "Share financial visibility with family members"
  },
  {
    icon: <Shield size={24} />,
    title: "Bank-level Security",
    description: "Your financial data is protected with enterprise security"
  }
]

export default function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything for Financial Control
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            From daily expenses to long-term planning, FYNOVO provides comprehensive tools for complete financial clarity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <div className="text-accent">
                    {feature.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-text-secondary text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/features" className="btn-secondary inline-flex items-center gap-2">
            <span>View All Features</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}