'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../lib/api';
import CarCard from '../components/CarCard';
import LoadingSpinner from '../components/LoadingSpinner';

// ---------- Hero Section ----------
function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Premium Car Rental
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Drive Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Journey,
            </span>
            Your Way
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md">
            Explore a wide range of premium cars at affordable prices and enjoy the best rental experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/explore-cars" className="btn-primary py-3.5 px-8 text-base justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Explore Cars
            </Link>
            <button
              onClick={() => document.getElementById('available-cars')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline py-3.5 px-8 text-base justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How It Works
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-slate-800/80 backdrop-blur-md border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-slate-700">
            {[
              { value: '500+', label: 'Premium Cars' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '50+', label: 'Locations' },
            ].map((stat) => (
              <div key={stat.label} className="py-4 px-6 text-center">
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="text-gray-400 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Available Cars ----------
function AvailableCarsSection() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

  api.get('/cars')
    .then(({ data }) => {
      setCars(data.slice(0, 6));
    })
    .catch((err) => {
    })
    .finally(() => setLoading(false));
}, []);

  return (
    <section id="available-cars" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Our Fleet</span>
          <h2 className="section-title mt-2">Available Cars</h2>
          <p className="section-subtitle">Choose from our wide selection of premium vehicles</p>
        </div>
        <Link href="/explore-cars" className="btn-outline text-sm flex-shrink-0">
          View All Cars
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><LoadingSpinner size="lg" text="Loading cars..." /></div>
      ) : cars.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No cars available yet.</div>
      ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}
    </section>
  );
}

// ---------- Why Choose Us ----------
function WhyChooseUsSection() {
  const features = [
    {
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      title: 'Best Price Guarantee',
      desc: 'Get the best rental prices with no hidden charges. We match any lower price you find.',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      title: 'Trusted & Secure',
      desc: 'Your safety and security are our top priority. All vehicles are regularly maintained and insured.',
      color: 'from-purple-500 to-purple-700',
    },
    {
      icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z',
      title: '24/7 Customer Support',
      desc: "We're here to help you anytime, anywhere. Our team is always ready to assist you.",
      color: 'from-emerald-500 to-emerald-700',
    },
  ];

  return (
    <section className="py-20 bg-slate-800/50 border-y border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Why DriveFleet</span>
          <h2 className="section-title mt-2">Why Choose Us</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We offer the most reliable and affordable car rental service in Bangladesh
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card p-8 hover:border-blue-500/50 transition-all duration-300 group text-center">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Testimonials ----------
function TestimonialsSection() {
  const reviews = [
    {
      name: 'Rakib H.',
      role: 'Business Owner',
      text: 'The car was clean and in great condition. Excellent service from start to finish. Highly recommend DriveFleet!',
      rating: 5,
      avatar: 'R',
    },
    {
      name: 'Nusrat J.',
      role: 'Software Engineer',
      text: 'Smooth booking process and friendly support. The car was exactly as described. Will definitely use again.',
      rating: 5,
      avatar: 'N',
    },
    {
      name: 'Arafat M.',
      role: 'Photographer',
      text: "Best car rental experience I've ever had! Transparent pricing, no hidden fees, and great vehicle selection.",
      rating: 5,
      avatar: 'A',
    },
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Reviews</span>
        <h2 className="section-title mt-2">What Our Customers Say</h2>
        <p className="section-subtitle">Real experiences from our satisfied customers</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="card p-6 hover:border-blue-500/50 transition-all duration-300">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: r.rating }).map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-300 leading-relaxed mb-5 italic">&ldquo;{r.text}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                {r.avatar}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{r.name}</p>
                <p className="text-gray-500 text-xs">{r.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- How It Works ----------
function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Choose a Car', desc: 'Browse our fleet and pick the perfect car for your journey.', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
    { num: '02', title: 'Book Instantly', desc: 'Fill in your details and confirm your booking in minutes.', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { num: '03', title: 'Pick Up & Drive', desc: 'Collect your car from the designated location and enjoy your ride.', icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0M13 17H9m10 0h-1M4.5 9l1.5-4h12l1.5 4M3 9h18M4.5 9H3v5a1 1 0 001 1h.5' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600/10 via-slate-800/20 to-slate-900 border-y border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Simple Process</span>
          <h2 className="section-title mt-2">How It Works</h2>
          <p className="section-subtitle">Get on the road in 3 easy steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          {steps.map((step, i) => (
            <div key={step.num} className="text-center relative">
              <div className="w-20 h-20 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-5 relative">
                <svg className="w-9 h-9 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.icon} />
                </svg>
                <span className="absolute -top-3 -right-3 w-7 h-7 bg-blue-600 rounded-full text-white text-xs font-bold flex items-center justify-center border-2 border-slate-900">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- CTA Section ----------
function CTASection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-10 md:p-16 text-center">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800')", backgroundSize: 'cover' }} />
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Ready to Hit the Road?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Start your journey today. Browse hundreds of cars and book the one that fits you best.
          </p>
          <Link href="/explore-cars" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold py-3.5 px-8 rounded-xl hover:bg-blue-50 transition-colors duration-200 text-base">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Browse Cars Now
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---------- Home Page ----------
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AvailableCarsSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
