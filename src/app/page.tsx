// // import { GlobalHeader } from "@/components/organisms/GlobalHeader";
// // import { HeroSection } from "@/components/organisms/HeroSection";

// // export default function Home() {
// //   return (
// //     <main className="min-h-screen bg-brand-midnight">
// //       <GlobalHeader />
// //       <HeroSection />
// //       {/* Placeholder for future Feature/Context Switcher sections */}
// //       <div className="h-[50vh]"></div>
// //     </main>
// //   );
// // }





// // app/page.tsx
// import Hero from '@/components/Hero'
// import WhySection from '@/components/WhySection'
// import FeatureSection from '@/components/FeatureSection'
// import TrustSection from '@/components/TrustSection'
// import FeaturesShowcase from '@/components/FeaturesShowcase'
// import AICapabilities from '@/components/AICapabilities'
// import Integrations from '@/components/Integrations'
// import Testimonials from '@/components/Testimonials'
// import Pricing from '@/components/Pricing'
// import CTASection from '@/components/CTASection'
// // import FeaturesSection from '@/components/FeatureSection'

// export default function Home() {
//   return (
//     <>
//       <Hero />
//       <WhySection />
//       <FeatureSection />
//       <TrustSection />
//       <FeaturesShowcase />
//       <AICapabilities />
//       <Integrations />
//       <Testimonials />
//       <Pricing />
//       <CTASection />
//     </>
//   )
// }






// app/page.tsx
import Hero from '@/components/Hero'
import WhySection from '@/components/WhySection'
// import FeatureSection from '@/components/FeatureSection'
import TrustSection from '@/components/TrustSection'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <WhySection />
      {/* <FeatureSection /> */}
      <TrustSection />
      <CTASection />
    </>
  )
}