'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import api from '../lib/api';
import toast from 'react-hot-toast';
import LoadingSpinner from './LoadingSpinner';

export default function BookingModal({ car, onClose }) {
  const { user } = useAuth();
  const router = useRouter();
  const [driverNeeded, setDriverNeeded] = useState(false);
  const [specialNote, setSpecialNote] = useState('');
  const [rentalDays, setRentalDays] = useState(1);
  const [loading, setLoading] = useState(false);

  const totalPrice = car.dailyRentPrice * rentalDays;

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to book a car.');
      router.push('/login');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/bookings', {
        carId: car._id,
        driverNeeded,
        specialNote,
        rentalDays,
      });
      toast.success('Car booked successfully!');
      onClose();
      router.push('/my-bookings');
    } catch (error) {
      const msg = error.response?.data?.message || 'Booking failed. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md shadow-2xl modal-content">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <div>
            <h2 className="text-xl font-bold text-white">Book Car</h2>
            <p className="text-gray-400 text-sm mt-0.5">Complete your booking details</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Car Summary */}
        <div className="p-5 border-b border-slate-700">
          <div className="flex items-center gap-4">
            <div className="w-20 h-16 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0">
              <img
                src={car.imageUrl}
                alt={car.carName}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200&h=150&fit=crop'; }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold truncate">{car.carName}</h3>
              <p className="text-gray-400 text-sm">{car.carType} &middot; {car.pickupLocation}</p>
              <p className="text-blue-400 font-bold mt-1">${car.dailyRentPrice}<span className="text-gray-400 font-normal text-xs">/day</span></p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleBook} className="p-5 space-y-4">
          {/* Rental Days */}
          <div>
            <label className="label">Rental Days</label>
            <input
              type="number"
              min="1"
              max="30"
              value={rentalDays}
              onChange={(e) => setRentalDays(Math.max(1, parseInt(e.target.value) || 1))}
              className="input-field"
            />
          </div>

          {/* Driver Needed */}
          <div>
            <label className="label">Driver Needed?</label>
            <div className="flex gap-3">
              {[
                { value: false, label: 'No' },
                { value: true, label: 'Yes' },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setDriverNeeded(opt.value)}
                  className={`flex-1 py-2.5 rounded-lg border font-medium text-sm transition-all duration-200 ${
                    driverNeeded === opt.value
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-700 border-slate-600 text-gray-400 hover:border-blue-500 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Special Note */}
          <div>
            <label className="label">Special Note <span className="text-gray-500 font-normal">(optional)</span></label>
            <textarea
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              placeholder="Any special requests..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Total Price */}
          <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
            <div className="flex justify-between items-center text-sm mb-1.5">
              <span className="text-gray-400">${car.dailyRentPrice} &times; {rentalDays} day{rentalDays > 1 ? 's' : ''}</span>
              <span className="text-white">${totalPrice}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-600">
              <span className="text-white font-semibold">Total Price</span>
              <span className="text-blue-400 font-bold text-lg">${totalPrice}</span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-3"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Booking...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Book Now
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
