// app/components/WhySection.tsx
import { Target, Eye, TrendingUp, Sparkles } from 'lucide-react'

export default function WhySection() {
  const points = [
    {
      icon: <Target size={24} />,
      title: "Complete Financial Picture",
      description: "See all your finances in one place—income, expenses, investments, and taxes."
    },
    {
      icon: <Eye size={24} />,
      title: "Real-time Clarity",
      description: "Understand exactly where your money goes with intuitive visualizations."
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Smart Insights",
      description: "Get personalized recommendations to optimize your financial decisions."
    },
    {
      icon: <Sparkles size={24} />,
      title: "Peace of Mind",
      description: "Bank-level security and privacy controls keep your data protected."
    }
  ]

  return (
    <section className="py-20">
      <div className="section-padding">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose FYNOVO?
          </h2>
          <p className="text-xl text-text-secondary">
            Most people manage finances across multiple apps. FYNOVO brings clarity and control to your entire financial life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((point, index) => (
            <div key={index} className="glass-card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                <div className="text-accent">
                  {point.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{point.title}</h3>
              <p className="text-text-secondary">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}