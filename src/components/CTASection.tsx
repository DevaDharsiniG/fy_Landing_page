// // app/components/CTASection.tsx
// "use client"
// import { CheckCircle, ArrowRight, Shield, Zap, Award } from 'lucide-react'
// import Link from 'next/link'

// export default function CTASection() {
//   const benefits = [
//     "No credit card required",
//     "14-day free trial",
//     "Cancel anytime",
//     "All features included",
//     "24/7 support",
//     "GDPR compliant"
//   ]

//   return (
//     <section id="cta" className="section-padding py-20">
//       <div className="relative overflow-hidden">
//         {/* Background Elements */}
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        
//         {/* Main Content */}
//         <div className="relative z-10 bg-gradient-to-br from-primary to-accent rounded-3xl p-8 md:p-12 text-white">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Content */}
//             <div>
//               <div className="flex items-center space-x-2 mb-6">
//                 <Award size={24} className="text-white/80" />
//                 <span className="text-white/80 font-medium">Ready to Transform Your Finances?</span>
//               </div>
              
//               <h2 className="text-3xl md:text-4xl font-bold mb-6">
//                 Take Control of Your Financial Life Today
//               </h2>
              
//               <p className="text-white/80 text-lg mb-8">
//                 Join 10,000+ users who trust FYNOVO with their financial data. 
//                 Start your journey to financial clarity and control.
//               </p>
              
//               <div className="space-y-4 mb-8">
//                 {benefits.map((benefit, index) => (
//                   <div key={index} className="flex items-center space-x-3">
//                     <CheckCircle size={20} className="text-white" />
//                     <span>{benefit}</span>
//                   </div>
//                 ))}
//               </div>
              
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <Link 
//                   href="/signup" 
//                   className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
//                 >
//                   <span>Start Free Trial</span>
//                   <ArrowRight size={20} />
//                 </Link>
                
//                 <Link 
//                   href="/demo" 
//                   className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:border-white transition-colors text-center"
//                 >
//                   Book a Demo
//                 </Link>
//               </div>
//             </div>
            
//             {/* Right Content - Stats */}
//             <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
//               <h3 className="text-2xl font-bold mb-6">Start Seeing Results</h3>
              
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
//                       <Shield size={20} />
//                     </div>
//                     <div>
//                       <div className="font-semibold">Secure Onboarding</div>
//                       <div className="text-white/60 text-sm">Bank-level encryption</div>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
//                       <Zap size={20} />
//                     </div>
//                     <div>
//                       <div className="font-semibold">Quick Setup</div>
//                       <div className="text-white/60 text-sm">5-minute configuration</div>
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Time Savings Calculator */}
//                 <div className="p-6 bg-white/5 rounded-xl">
//                   <h4 className="font-semibold mb-4">Average Time Saved</h4>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-white/60">Bookkeeping</span>
//                       <span className="font-semibold">15 hrs/month</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-white/60">Tax Preparation</span>
//                       <span className="font-semibold">8 hrs/month</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-white/60">Investment Tracking</span>
//                       <span className="font-semibold">6 hrs/month</span>
//                     </div>
//                     <div className="pt-3 border-t border-white/10">
//                       <div className="flex justify-between font-bold text-lg">
//                         <span>Total Savings</span>
//                         <span className="text-secondary">29 hrs/month</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           {/* Trust Badges */}
//           <div className="mt-12 pt-8 border-t border-white/20">
//             <div className="flex flex-wrap justify-center items-center gap-8">
//               <div className="text-center">
//                 <div className="text-2xl font-bold">256-bit</div>
//                 <div className="text-white/60 text-sm">Encryption</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">ISO 27001</div>
//                 <div className="text-white/60 text-sm">Certified</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">99.9%</div>
//                 <div className="text-white/60 text-sm">Uptime</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">GDPR</div>
//                 <div className="text-white/60 text-sm">Compliant</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       {/* Bottom CTA */}
//       <div className="mt-12 text-center">
//         <p className="text-gray-600 text-lg mb-4">
//           No complexity. Just clarity.
//         </p>
//         <Link 
//           href="/signup" 
//           className="inline-flex items-center space-x-2 text-accent font-semibold text-lg hover:text-accent/80 transition-colors"
//         >
//           <span>Start Using FYNOVO Today</span>
//           <ArrowRight size={20} />
//         </Link>
//       </div>
//     </section>
//   )
// }







// app/components/CTASection.tsx
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="section-padding">
        <div className="glass-card p-8 md:p-12 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready for Financial Clarity?
            </h2>
            
            <p className="text-xl text-text-secondary mb-8">
              Join thousands who have taken control of their finances with FYNOVO.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                "No credit card required",
                "14-day free trial",
                "Cancel anytime"
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-center gap-2">
                  <CheckCircle size={20} className="text-accent" />
                  <span className="text-text-secondary">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/login" 
                className="btn-primary flex items-center justify-center gap-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={20} />
              </Link>
              <Link 
                href="/demo" 
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}