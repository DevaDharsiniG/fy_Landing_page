// // // app/components/Navbar.tsx
// // import Link from 'next/link'
// // import { Menu, X, ChevronDown } from 'lucide-react'
// // import { useState } from 'react'

// // export default function Navbar() {
// //   const [isOpen, setIsOpen] = useState(false)
// //   const [featuresOpen, setFeaturesOpen] = useState(false)

// //   return (
// //     <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
// //       <div className="section-padding py-4">
// //         <div className="flex items-center justify-between">
// //           {/* Logo */}
// //           <div className="flex items-center space-x-2">
// //             <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
// //               <span className="text-white font-bold text-xl">F</span>
// //             </div>
// //             <span className="text-2xl font-bold text-primary">FYNOVO</span>
// //           </div>

// //           {/* Desktop Navigation */}
// //           <div className="hidden md:flex items-center space-x-8">
// //             <Link href="#features" className="text-gray-700 hover:text-accent transition-colors">
// //               Features
// //             </Link>
// //             <Link href="#ai" className="text-gray-700 hover:text-accent transition-colors">
// //               AI Insights
// //             </Link>
// //             <Link href="#integrations" className="text-gray-700 hover:text-accent transition-colors">
// //               Integrations
// //             </Link>
// //             <Link href="#pricing" className="text-gray-700 hover:text-accent transition-colors">
// //               Pricing
// //             </Link>
// //           </div>

// //           {/* CTA Buttons */}
// //           <div className="hidden md:flex items-center space-x-4">
// //             <Link href="/login" className="text-gray-700 hover:text-accent transition-colors">
// //               Sign In
// //             </Link>
// //             <Link href="#cta" className="btn-primary">
// //               Get Started Free
// //             </Link>
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <button 
// //             className="md:hidden text-gray-700"
// //             onClick={() => setIsOpen(!isOpen)}
// //           >
// //             {isOpen ? <X size={24} /> : <Menu size={24} />}
// //           </button>
// //         </div>

// //         {/* Mobile Menu */}
// //         {isOpen && (
// //           <div className="md:hidden mt-4 pb-4 space-y-4">
// //             <Link href="#features" className="block py-2 text-gray-700 hover:text-accent">
// //               Features
// //             </Link>
// //             <Link href="#ai" className="block py-2 text-gray-700 hover:text-accent">
// //               AI Insights
// //             </Link>
// //             <Link href="#integrations" className="block py-2 text-gray-700 hover:text-accent">
// //               Integrations
// //             </Link>
// //             <Link href="#pricing" className="block py-2 text-gray-700 hover:text-accent">
// //               Pricing
// //             </Link>
// //             <div className="pt-4 border-t border-gray-200 space-y-3">
// //               <Link href="/login" className="block py-2 text-gray-700 hover:text-accent">
// //                 Sign In
// //               </Link>
// //               <Link href="#cta" className="btn-primary block text-center">
// //                 Get Started Free
// //               </Link>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </nav>
// //   )
// // }




// // app/components/Navbar.tsx
// 'use client' // 👈 Add this at the top

// import Link from 'next/link'
// import { Menu, X, ChevronDown } from 'lucide-react'
// import { useState } from 'react'

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [featuresOpen, setFeaturesOpen] = useState(false)

//   return (
//     <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
//       <div className="section-padding py-4">
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
//               <span className="text-white font-bold text-xl">F</span>
//             </div>
//             <span className="text-2xl font-bold text-primary">FYNOVO</span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8">
//             <Link href="#features" className="text-gray-700 hover:text-accent transition-colors">
//               Features
//             </Link>
//             <Link href="#ai" className="text-gray-700 hover:text-accent transition-colors">
//               AI Insights
//             </Link>
//             <Link href="#integrations" className="text-gray-700 hover:text-accent transition-colors">
//               Integrations
//             </Link>
//             <Link href="#pricing" className="text-gray-700 hover:text-accent transition-colors">
//               Pricing
//             </Link>
//           </div>

//           {/* CTA Buttons */}
//           <div className="hidden md:flex items-center gap-4">
//             <Link href="/login" className="text-gray-700 hover:text-accent transition-colors">
//               Sign In
//             </Link>
//             <Link href="#cta" className="btn-primary">
//               Get Started Free
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button 
//             className="md:hidden text-gray-700"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden mt-4 pb-4 space-y-4">
//             <Link href="#features" className="block py-2 text-gray-700 hover:text-accent">
//               Features
//             </Link>
//             <Link href="#ai" className="block py-2 text-gray-700 hover:text-accent">
//               AI Insights
//             </Link>
//             <Link href="#integrations" className="block py-2 text-gray-700 hover:text-accent">
//               Integrations
//             </Link>
//             <Link href="#pricing" className="block py-2 text-gray-700 hover:text-accent">
//               Pricing
//             </Link>
//             <div className="pt-4 border-t border-gray-200 space-y-3">
//               <Link href="/login" className="block py-2 text-gray-700 hover:text-accent">
//                 Sign In
//               </Link>
//               <Link href="#cta" className="btn-primary block text-center">
//                 Get Started Free
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   )
// }




// app/components/Navbar.tsx
'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { name: 'Features', href: '/features' },
    { name: 'Why FYNOVO', href: '/why-fynovo' },
    { name: 'Pricing', href: '/pricing' },
  ]

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-white/10">
      <div className="section-padding">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-bold text-primary-900">FYNOVO</span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-accent'
                    : 'text-gray-600 hover:text-accent'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-gray-600 hover:text-accent transition-colors"
            >
              Sign In
            </Link>
            <Link href="/login" className="btn-primary text-sm px-6 py-3">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <div className="space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block py-2 px-4 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-accent/10 text-accent font-medium'
                      : 'text-gray-600 hover:text-accent hover:bg-gray-50'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Link 
                  href="/login" 
                  className="block py-2 px-4 text-gray-600 hover:text-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  href="/login" 
                  className="block btn-primary text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}