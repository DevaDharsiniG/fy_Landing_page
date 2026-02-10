// // // app/components/Hero.tsx
// // import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react'
// // import Link from 'next/link'

// // export default function Hero() {
// //   return (
// //     <section className="section-padding pt-20 md:pt-32 pb-20">
// //       <div className="grid lg:grid-cols-2 gap-12 items-center">
// //         {/* Left Content */}
// //         <div>
// //           <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
// //             <Shield size={16} />
// //             <span className="text-sm font-medium">Trusted by 10,000+ Users</span>
// //           </div>
          
// //           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-6">
// //             One App. 
// //             <span className="text-accent"> Total Financial</span> 
// //             Control.
// //           </h1>
          
// //           <p className="text-xl text-gray-600 mb-8 max-w-2xl">
// //             Track income, expenses, profits, dues, assets, investments & taxes — 
// //             all in one powerful, AI-enhanced dashboard. Make confident financial decisions.
// //           </p>
          
// //           <div className="flex flex-col sm:flex-row gap-4 mb-10">
// //             <Link href="#cta" className="btn-primary flex items-center justify-center space-x-2">
// //               <span>Get Started Free</span>
// //               <ArrowRight size={20} />
// //             </Link>
// //             <Link href="#features" className="btn-secondary flex items-center justify-center space-x-2">
// //               <span>View Features</span>
// //               <TrendingUp size={20} />
// //             </Link>
// //           </div>
          
// //           {/* Stats */}
// //           <div className="grid grid-cols-3 gap-4">
// //             <div>
// //               <div className="text-2xl font-bold text-primary">₹2.5B+</div>
// //               <div className="text-sm text-gray-500">Assets Tracked</div>
// //             </div>
// //             <div>
// //               <div className="text-2xl font-bold text-primary">98%</div>
// //               <div className="text-sm text-gray-500">Accuracy Rate</div>
// //             </div>
// //             <div>
// //               <div className="text-2xl font-bold text-primary">24/7</div>
// //               <div className="text-sm text-gray-500">Live Updates</div>
// //             </div>
// //           </div>
// //         </div>
        
// //         {/* Right - Dashboard Preview */}
// //         <div className="relative">
// //           <div className="relative z-10 bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
// //             {/* Mock Dashboard */}
// //             <div className="space-y-6">
// //               <div className="flex justify-between items-center">
// //                 <h3 className="font-semibold text-lg">Financial Dashboard</h3>
// //                 <div className="text-sm text-success bg-success/10 px-3 py-1 rounded-full">
// //                   Excellent
// //                 </div>
// //               </div>
              
// //               <div className="grid grid-cols-2 gap-4">
// //                 <div className="bg-light p-4 rounded-xl">
// //                   <div className="text-sm text-gray-500">Total Revenue</div>
// //                   <div className="text-2xl font-bold">₹2,67,917</div>
// //                 </div>
// //                 <div className="bg-light p-4 rounded-xl">
// //                   <div className="text-sm text-gray-500">Net Profit</div>
// //                   <div className="text-2xl font-bold text-success">₹2,66,899</div>
// //                 </div>
// //               </div>
              
// //               <div className="space-y-3">
// //                 <div className="flex justify-between">
// //                   <span className="text-gray-600">Monthly Spending</span>
// //                   <span className="font-medium">₹48,766 Saved</span>
// //                 </div>
// //                 <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
// //                   <div className="h-full w-3/4 bg-accent rounded-full"></div>
// //                 </div>
// //                 <div className="flex justify-between text-sm text-gray-500">
// //                   <span>Wants: ₹0</span>
// //                   <span>Needs: ₹1,234</span>
// //                   <span>Savings: ₹48,766</span>
// //                 </div>
// //               </div>
              
// //               {/* Asset Preview */}
// //               <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
// //                 <div className="flex justify-between items-center">
// //                   <div>
// //                     <div className="font-medium">Gold Assets</div>
// //                     <div className="text-2xl font-bold">₹22,236</div>
// //                   </div>
// //                   <div className="text-success">+1.07%</div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
          
// //           {/* Floating Elements */}
// //           <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-xl animate-pulse"></div>
// //           <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/10 rounded-full blur-xl animate-pulse-slow"></div>
// //         </div>
// //       </div>
// //     </section>
// //   )
// // }



// // app/components/Hero.tsx (Updated for Tailwind v4)
// 'use client'

// import { ArrowRight, Shield, TrendingUp } from 'lucide-react'
// import Link from 'next/link'

// export default function Hero() {
//   return (
//     <section className="section-padding pt-20 md:pt-32 pb-20">
//       <div className="grid lg:grid-cols-2 gap-12 items-center">
//         {/* Left Content */}
//         <div>
//           <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
//             <Shield size={16} />
//             <span className="text-sm font-medium">Trusted by 10,000+ Users</span>
//           </div>
          
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-6">
//             One App. 
//             <span className="text-accent"> Total Financial</span> 
//             Control.
//           </h1>
          
//           <p className="text-xl text-gray-600 mb-8 max-w-2xl">
//             Track income, expenses, profits, dues, assets, investments & taxes — 
//             all in one powerful, AI-enhanced dashboard. Make confident financial decisions.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 mb-10">
//             <Link href="#cta" className="btn-primary flex items-center justify-center gap-2">
//               <span>Get Started Free</span>
//               <ArrowRight size={20} />
//             </Link>
//             <Link href="#features" className="btn-secondary flex items-center justify-center gap-2">
//               <span>View Features</span>
//               <TrendingUp size={20} />
//             </Link>
//           </div>
          
//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-4">
//             <div>
//               <div className="text-2xl font-bold text-primary">₹2.5B+</div>
//               <div className="text-sm text-gray-500">Assets Tracked</div>
//             </div>
//             <div>
//               <div className="text-2xl font-bold text-primary">98%</div>
//               <div className="text-sm text-gray-500">Accuracy Rate</div>
//             </div>
//             <div>
//               <div className="text-2xl font-bold text-primary">24/7</div>
//               <div className="text-sm text-gray-500">Live Updates</div>
//             </div>
//           </div>
//         </div>
        
//         {/* Right - Dashboard Preview */}
//         <div className="relative">
//           <div className="relative z-10 bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
//             {/* Mock Dashboard */}
//             <div className="space-y-6">
//               <div className="flex justify-between items-center">
//                 <h3 className="font-semibold text-lg">Financial Dashboard</h3>
//                 <div className="text-sm text-success bg-success/10 px-3 py-1 rounded-full">
//                   Excellent
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="bg-light p-4 rounded-xl">
//                   <div className="text-sm text-gray-500">Total Revenue</div>
//                   <div className="text-2xl font-bold">₹2,67,917</div>
//                 </div>
//                 <div className="bg-light p-4 rounded-xl">
//                   <div className="text-sm text-gray-500">Net Profit</div>
//                   <div className="text-2xl font-bold text-success">₹2,66,899</div>
//                 </div>
//               </div>
              
//               {/* Rest of the component remains similar */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }






// app/components/Hero.tsx
import Link from 'next/link'
import { ArrowRight, Shield, Lock, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-24 md:pt-32 pb-20">
      <div className="section-padding">
        {/* Trust Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-sm border border-white/[0.15] rounded-full px-6 py-3">
            <div className="flex items-center gap-3">
              <Shield size={14} className="text-accent" />
              <span className="text-sm text-text-secondary">Regulated</span>
              <div className="w-1 h-1 bg-text-muted rounded-full"></div>
              <Lock size={14} className="text-accent" />
              <span className="text-sm text-text-secondary">Encrypted</span>
              <div className="w-1 h-1 bg-text-muted rounded-full"></div>
              <Award size={14} className="text-accent" />
              <span className="text-sm text-text-secondary">Insured</span>
            </div>
          </div>
        </div>

        {/* Headline */}
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            One App. 
            <span className="gradient-text"> Total Financial</span> 
            Control.
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Financial clarity for individuals, families, and businesses. 
            Track, understand, and optimize your finances with confidence.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link 
            href="/login" 
            className="btn-primary flex items-center justify-center gap-2"
          >
            <span>Get Started Free</span>
            <ArrowRight size={20} />
          </Link>
          <Link 
            href="/features" 
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <span>Explore Features</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '10,000+', label: 'Active Users' },
            { value: '₹500Cr+', label: 'Assets Managed' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '256-bit', label: 'Encryption' },
          ].map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center">
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}