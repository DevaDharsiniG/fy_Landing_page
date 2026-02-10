// app/components/Testimonials.tsx
'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Freelance Developer",
    avatar: "RK",
    content: "FYNOVO transformed how I manage my freelance income. The project tracking feature alone saved me 10 hours a month on client billing.",
    rating: 5,
    stats: "₹2.5L+ income tracked"
  },
  {
    name: "Priya Sharma",
    role: "Small Business Owner",
    avatar: "PS",
    content: "The AI tax recommendations helped us save ₹87,000 in taxes last year. The investment insights are incredibly accurate.",
    rating: 5,
    stats: "98% tax optimization"
  },
  {
    name: "Amit Patel",
    role: "Investment Advisor",
    avatar: "AP",
    content: "My clients love the asset management features. Real-time gold prices and portfolio tracking make my job so much easier.",
    rating: 4,
    stats: "₹5Cr+ assets managed"
  },
  {
    name: "Neha Gupta",
    role: "Family Finance Manager",
    avatar: "NG",
    content: "Finally, an app that understands Indian family finances! The due book feature resolved all our loan tracking issues.",
    rating: 5,
    stats: "40% better budgeting"
  },
  {
    name: "Vikram Singh",
    role: "Startup Founder",
    avatar: "VS",
    content: "The WooCommerce integration automates 90% of our accounting. We've reduced our finance team's workload by 60%.",
    rating: 5,
    stats: "₹50L+ revenue tracked"
  },
  {
    name: "Sneha Reddy",
    role: "CA Professional",
    avatar: "SR",
    content: "I recommend FYNOVO to all my clients. The GST and tax features are incredibly accurate for Indian compliance.",
    rating: 5,
    stats: "200+ clients onboarded"
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3)
  if (visibleTestimonials.length < 3) {
    visibleTestimonials.push(...testimonials.slice(0, 3 - visibleTestimonials.length))
  }

  return (
    <section className="section-padding py-20 bg-gradient-to-b from-white to-light">
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-6 py-3 rounded-full mb-6">
          <Quote size={20} />
          <span className="font-medium">Trusted by Real Users</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Loved by Individuals & Businesses
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Join thousands of users who have transformed their financial management with FYNOVO.
        </p>
      </div>

      {/* Testimonial Cards */}
      <div className="relative">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {visibleTestimonials.map((testimonial, index) => (
            <div 
              key={`${testimonial.name}-${index}`} 
              className="card hover:shadow-medium transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                    />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              
              <div className="pt-6 border-t border-gray-100">
                <div className="text-sm font-medium text-primary">{testimonial.stats}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="mt-16 bg-white rounded-2xl p-8 shadow-soft">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">₹500Cr+</div>
            <div className="text-gray-600">Assets Managed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-gray-600">Retention Rate</div>
          </div>
        </div>
      </div>
    </section>
  )
}