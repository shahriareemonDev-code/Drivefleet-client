'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import api from '../../../lib/api';
import { useAuth } from '../../../contexts/AuthContext';
import { PageLoader } from '../../../components/LoadingSpinner';
import BookingModal from '../../../components/BookingModal';

export default function CarDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const placeholderImages = [
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80',
    'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80',
  ];

  useEffect(() => {
  api.get(`/cars/${id}`)
    .then(({ data }) => {
      setCar(data);
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      setLoading(false);
    });
}, [id]);

  if (loading) return <PageLoader />;

  if (!car) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-5">
          <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Car Not Found</h2>
        <p className="text-gray-400 mb-6">The car you're looking for doesn't exist.</p>
        <Link href="/explore-cars" className="btn-primary">Back to Explore Cars</Link>
      </div>
    );
  }

  const specs = [
    { label: 'Type', value: car.carType, icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0' },
    { label: 'Seats', value: `${car.seatCapacity} Seats`, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    { label: 'Location', value: car.pickupLocation, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    { label: 'Booking Count', value: car.bookingCount, icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <Link href="/explore-cars" className="hover:text-white transition-colors">Explore Cars</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        <span className="text-blue-400">Car Details</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-800">
            <img
              src={car.image}
              alt={car.model}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <span className={car.availabilityStatus === 'Available' ? 'badge-available' : 'badge-unavailable'}>
                {car.availabilityStatus}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {[car.imageUrl, ...placeholderImages.slice(0, 2)].map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(i)}
                className={`h-20 rounded-xl overflow-hidden bg-slate-800 cursor-pointer border-2 transition-colors ${activeImage === i ? 'border-blue-500' : 'border-slate-700 hover:border-slate-500'}`}
              >
                <img
                  src={i === 0 ? car.imageUrl : img}
                  alt={`${car.carName} ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = placeholderImages[i % 3]; }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{car.carName}</h1>
              <span className={car.availabilityStatus === 'Available' ? 'badge-available flex-shrink-0' : 'badge-unavailable flex-shrink-0'}>
                {car.availabilityStatus}
              </span>
            </div>
            <div className="flex items-end gap-2 mt-3">
              <span className="text-4xl font-black text-blue-400">${car.dailyRentPrice}</span>
              <span className="text-gray-400 mb-1">/ day</span>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-3">
            {specs.map((spec) => (
              <div key={spec.label} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={spec.icon} />
                  </svg>
                  <span className="text-gray-500 text-xs">{spec.label}</span>
                </div>
                <p className="text-white font-semibold text-sm">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-3">About This Car</h3>
            <p className="text-gray-400 leading-relaxed text-sm">{car.description}</p>
          </div>

          {/* Book Button */}
          {car.availabilityStatus === 'Available' ? (
            user ? (
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary w-full justify-center py-4 text-base"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Book Now
              </button>
            ) : (
              <Link href="/login" className="btn-primary w-full justify-center py-4 text-base">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Login to Book
              </Link>
            )
          ) : (
            <button
              disabled
              className="btn-primary w-full justify-center py-4 text-base opacity-50 cursor-not-allowed"
            >
              Currently Unavailable
            </button>
          )}
        </div>
      </div>

      {showModal && <BookingModal car={car} onClose={() => setShowModal(false)} />}
    </div>
  );
}
