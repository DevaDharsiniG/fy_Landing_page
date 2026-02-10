// // import type { Metadata } from "next";
// // import { Inter } from "next/font/google";
// // import "./globals.css";

// // const inter = Inter({
// //   variable: "--font-inter",
// //   subsets: ["latin"],
// //   display: "swap",
// // });

// // export const metadata: Metadata = {
// //   title: "Fynovo | Banking Infrastructure for the Future",
// //   description: "Secure, scalable, and instant financial infrastructure for developers and businesses.",
// // };

// // export default function RootLayout({
// //   children,
// // }: Readonly<{
// //   children: React.ReactNode;
// // }>) {
// //   return (
// //     <html lang="en">
// //       <body
// //         className={`${inter.variable} antialiased bg-brand-midnight text-white`}
// //       >
// //         {children}
// //       </body>
// //     </html>
// //   );
// // }



// // app/layout.tsx
// import type { Metadata } from 'next'
// import { Inter, Poppins } from 'next/font/google'
// import './globals.css'
// import Navbar from '@/components/Navbar'
// import Footer from '@/components/Footer'

// const inter = Inter({ 
//   subsets: ['latin'],
//   variable: '--font-inter',
// })

// const poppins = Poppins({
//   weight: ['400', '500', '600', '700'],
//   subsets: ['latin'],
//   variable: '--font-poppins',
// })

// export const metadata: Metadata = {
//   title: 'FYNOVO - One App. Total Financial Control.',
//   description: 'Track income, expenses, profits, dues, assets, investments & taxes — all in one powerful dashboard.',
//   keywords: ['finance', 'expense tracker', 'investment', 'tax', 'budget', 'financial management'],
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
//       <body className="min-h-screen bg-gradient-to-b from-light/50 to-white">
//         <Navbar />
//         <main className="pt-16">
//           {children}
//         </main>
//         <Footer />
//       </body>
//     </html>
//   )
// }





// // app/layout.tsx
// import type { Metadata } from 'next'
// import { Inter, Poppins } from 'next/font/google'
// import './globals.css'
// import Navbar from '@/components/Navbar'
// import Footer from '@/components/Footer'

// const inter = Inter({ 
//   subsets: ['latin'],
//   variable: '--font-inter',
// })

// const poppins = Poppins({
//   weight: ['400', '500', '600', '700'],
//   subsets: ['latin'],
//   variable: '--font-poppins',
// })

// export const metadata: Metadata = {
//   title: 'FYNOVO - One App. Total Financial Control.',
//   description: 'Track income, expenses, profits, dues, assets, investments & taxes — all in one powerful dashboard.',
//   keywords: ['finance', 'expense tracker', 'investment', 'tax', 'budget', 'financial management'],
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
//       <body className="min-h-screen bg-gradient-to-b from-light to-white">
//         <Navbar />
//         <main className="pt-16">
//           {children}
//         </main>
//         <Footer />
//       </body>
//     </html>
//   )
// }





// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'FYNOVO - One App. Total Financial Control.',
  description: 'Financial clarity for individuals, families, and businesses. Track, understand, and optimize your finances with confidence.',
  keywords: ['finance', 'expense tracker', 'investment', 'tax planning', 'financial management', 'budgeting'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen bg-gradient-to-b from-primary-900 to-primary-800">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}