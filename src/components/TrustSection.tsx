// // app/components/TrustSection.tsx
// "use client"
// import { Lock, Eye, Brain, CheckCircle } from 'lucide-react'

// export default function TrustSection() {
//   const trustPoints = [
//     {
//       icon: <Lock className="text-accent" size={24} />,
//       title: "Bank-Level Security",
//       description: "256-bit encryption & secure data handling"
//     },
//     {
//       icon: <Eye className="text-accent" size={24} />,
//       title: "Complete Visibility",
//       description: "See every rupee, track every transaction"
//     },
//     {
//       icon: <Brain className="text-accent" size={24} />,
//       title: "AI-Powered Insights",
//       description: "Smart recommendations for your finances"
//     },
//     {
//       icon: <CheckCircle className="text-accent" size={24} />,
//       title: "Real-time Accuracy",
//       description: "Live market data & instant updates"
//     }
//   ]

//   return (
//     <section className="section-padding py-20 bg-gradient-to-b from-white to-light">
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
//           Trusted for Everyday Finance
//         </h2>
//         <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//           FYNOVO is built for real people managing real money. Your financial data is protected with enterprise-grade security.
//         </p>
//       </div>
      
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//         {trustPoints.map((point, index) => (
//           <div key={index} className="card text-center">
//             <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
//               {point.icon}
//             </div>
//             <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
//             <p className="text-gray-600">{point.description}</p>
//           </div>
//         ))}
//       </div>
      
//       {/* Security Badges */}
//       <div className="mt-16 pt-8 border-t border-gray-200">
//         <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
//           <div className="text-center">
//             <div className="text-3xl font-bold text-primary">256-bit</div>
//             <div className="text-gray-600">Encryption</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold text-primary">GDPR</div>
//             <div className="text-gray-600">Compliant</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold text-primary">SOC 2</div>
//             <div className="text-gray-600">Certified</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold text-primary">ISO 27001</div>
//             <div className="text-gray-600">Certified</div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }













// app/components/TrustSection.tsx
import { Lock, Shield, Eye, FileLock } from 'lucide-react'
import Link from 'next/link'

export default function TrustSection() {
  const securityFeatures = [
    {
      icon: <Lock size={24} />,
      title: "End-to-End Encryption",
      description: "All your financial data is encrypted with 256-bit encryption"
    },
    {
      icon: <Shield size={24} />,
      title: "GDPR & SOC 2 Compliant",
      description: "Enterprise-grade compliance and data protection standards"
    },
    {
      icon: <Eye size={24} />,
      title: "Privacy First",
      description: "We never sell your data. You own your financial information"
    },
    {
      icon: <FileLock size={24} />,
      title: "Regular Security Audits",
      description: "Continuous security testing by independent third parties"
    }
  ]

  return (
    <section className="py-20">
      <div className="section-padding">
        <div className="glass-card p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Trust & Security
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Your financial data deserves the highest level of protection. FYNOVO is built with security at its core.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-accent">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-text-secondary text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/[0.1]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-white mb-2">Your Data Stays Yours</div>
                <p className="text-text-secondary">
                  We believe in complete transparency and control over your financial information.
                </p>
              </div>
              <Link 
                href="/security" 
                className="btn-secondary whitespace-nowrap"
              >
                Learn About Security
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}