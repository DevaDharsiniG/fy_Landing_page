// // app/components/Footer.tsx
// import Link from 'next/link'
// import { Facebook, Twitter, Linkedin, Instagram, Github } from 'lucide-react'

// export default function Footer() {
//   const footerLinks = {
//     Product: [
//       { name: "Features", href: "#features" },
//       { name: "AI Insights", href: "#ai" },
//       { name: "Integrations", href: "#integrations" },
//       { name: "Pricing", href: "#pricing" },
//     ],
//     Company: [
//       { name: "About", href: "#" },
//       { name: "Careers", href: "#" },
//       { name: "Blog", href: "#" },
//       { name: "Press", href: "#" },
//     ],
//     Resources: [
//       { name: "Documentation", href: "#" },
//       { name: "Help Center", href: "#" },
//       { name: "Community", href: "#" },
//       { name: "API Status", href: "#" },
//     ],
//     Legal: [
//       { name: "Privacy Policy", href: "#" },
//       { name: "Terms of Service", href: "#" },
//       { name: "Cookie Policy", href: "#" },
//       { name: "GDPR", href: "#" },
//     ],
//   }

//   const socialLinks = [
//     { icon: <Facebook size={20} />, href: "#" },
//     { icon: <Twitter size={20} />, href: "#" },
//     { icon: <Linkedin size={20} />, href: "#" },
//     { icon: <Instagram size={20} />, href: "#" },
//     { icon: <Github size={20} />, href: "#" },
//   ]

//   return (
//     <footer className="bg-primary text-white">
//       <div className="section-padding py-12">
//         <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
//           {/* Brand */}
//           <div className="lg:col-span-2">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
//                 <span className="text-primary font-bold text-xl">F</span>
//               </div>
//               <span className="text-2xl font-bold">FYNOVO</span>
//             </div>
//             <p className="text-gray-300 mb-6 max-w-md">
//               One app for total financial control. Track, analyze, and optimize your finances with AI-powered insights.
//             </p>
//             <div className="flex space-x-4">
//               {socialLinks.map((social, index) => (
//                 <a
//                   key={index}
//                   href={social.href}
//                   className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
//                 >
//                   {social.icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Links */}
//           {Object.entries(footerLinks).map(([category, links]) => (
//             <div key={category}>
//               <h3 className="font-semibold text-lg mb-4">{category}</h3>
//               <ul className="space-y-3">
//                 {links.map((link) => (
//                   <li key={link.name}>
//                     <Link
//                       href={link.href}
//                       className="text-gray-300 hover:text-white transition-colors"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         <div className="border-t border-white/20 mt-12 pt-8">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <div className="text-gray-300 text-sm mb-4 md:mb-0">
//               © {new Date().getFullYear()} FYNOVO. All rights reserved.
//             </div>
//             <div className="flex flex-wrap gap-6 text-sm">
//               <a href="#" className="text-gray-300 hover:text-white">
//                 Security
//               </a>
//               <a href="#" className="text-gray-300 hover:text-white">
//                 Compliance
//               </a>
//               <a href="#" className="text-gray-300 hover:text-white">
//                 Sitemap
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }



// app/components/Footer.tsx
import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    Product: [
      { name: "Features", href: "/features" },
      { name: "Why FYNOVO", href: "/why-fynovo" },
      { name: "Pricing", href: "/pricing" },
      { name: "Security", href: "/security" },
    ],
    Company: [
      { name: "About", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
      { name: "Press", href: "/press" },
    ],
    Resources: [
      { name: "Help Center", href: "/help" },
      { name: "API Docs", href: "/api" },
      { name: "Community", href: "/community" },
      { name: "Status", href: "/status" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Compliance", href: "/compliance" },
    ],
  }

  const socialLinks = [
    { icon: <Twitter size={20} />, href: "https://twitter.com/fynovo" },
    { icon: <Linkedin size={20} />, href: "https://linkedin.com/company/fynovo" },
    { icon: <Instagram size={20} />, href: "https://instagram.com/fynovo" },
    { icon: <Facebook size={20} />, href: "https://facebook.com/fynovo" },
  ]

  return (
    <footer className="border-t border-white/[0.1]">
      <div className="section-padding py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-2xl font-bold text-white">FYNOVO</span>
            </div>
            <p className="text-text-secondary mb-6 max-w-md">
              Financial clarity for individuals, families, and businesses. 
              One app for total financial control.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/[0.08] rounded-lg flex items-center justify-center hover:bg-white/[0.12] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="text-text-secondary hover:text-white transition-colors">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.1] mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-text-secondary text-sm text-center md:text-left">
              © {new Date().getFullYear()} FYNOVO Technologies. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-text-secondary hover:text-white">
                Privacy
              </a>
              <a href="#" className="text-text-secondary hover:text-white">
                Security
              </a>
              <a href="#" className="text-text-secondary hover:text-white">
                Compliance
              </a>
              <a href="#" className="text-text-secondary hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}