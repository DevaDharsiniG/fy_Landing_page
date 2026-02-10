// app/components/Integrations.tsx
import { ShoppingBag, Store, Coins, BarChart3, Database, Cloud } from 'lucide-react'

const integrations = [
  {
    icon: <ShoppingBag size={32} />,
    name: "WooCommerce",
    description: "Sync 100,000+ orders automatically",
    stats: "₹6,54,546 Total",
    color: "bg-blue-100"
  },
  {
    icon: <Store size={32} />,
    name: "Shopify",
    description: "Real-time sales tracking",
    stats: "₹2,94,837 Total",
    color: "bg-green-100"
  },
  {
    icon: <Coins size={32} />,
    name: "GoldAPI.io",
    description: "Live gold & silver prices",
    stats: "Real-time rates",
    color: "bg-yellow-100"
  },
  {
    icon: <BarChart3 size={32} />,
    name: "Market Data",
    description: "Nifty 50 & Sensex updates",
    stats: "Live indices",
    color: "bg-purple-100"
  },
  {
    icon: <Database size={32} />,
    name: "Bank APIs",
    description: "Secure bank connections",
    stats: "256-bit encrypted",
    color: "bg-indigo-100"
  },
  {
    icon: <Cloud size={32} />,
    name: "Cloud Storage",
    description: "Secure data backup",
    stats: "Auto-sync",
    color: "bg-cyan-100"
  }
]

export default function Integrations() {
  return (
    <section id="integrations" className="section-padding py-20 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Seamless Integrations
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Connect FYNOVO with your existing tools and get real-time data from trusted sources.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration, index) => (
          <div key={index} className={`${integration.color} p-6 rounded-2xl hover:shadow-medium transition-all duration-300`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                {integration.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{integration.name}</h3>
                <p className="text-gray-600 text-sm">{integration.description}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/50">
              <div className="text-lg font-medium">{integration.stats}</div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Integration Stats */}
      <div className="mt-16 bg-gradient-to-r from-primary to-accent text-white rounded-2xl p-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">100K+</div>
            <div className="text-white/80">Orders Synced Daily</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">&lt;100ms</div>
            <div className="text-white/80">API Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">99.9%</div>
            <div className="text-white/80">Uptime Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  )
}