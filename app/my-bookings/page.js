'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import { PageLoader } from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';

export default function MyBookingsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelModal, setCancelModal] = useState(null);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    api.get('/api/bookings/my-bookings')
      .then(({ data }) => setBookings(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) return <PageLoader />;
  if (!user) return null;

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try {
      const { data } = await api.patch(`/api/bookings/${id}/status`, { status });
      setBookings((prev) => prev.map((b) => b._id === id ? data.booking : b));
      toast.success(`Booking ${status.toLowerCase()}.`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed.');
    } finally {
      setUpdating(null);
      setCancelModal(null);
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  const statusClass = { Confirmed: 'badge-confirmed', Completed: 'badge-completed', Cancelled: 'badge-cancelled' };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Account</span>
        <h1 className="text-4xl font-black text-white mt-2 mb-3">My Bookings</h1>
        <nav className="text-sm text-gray-400">
          <span>Home</span><span className="mx-2">/</span>
          <span className="text-blue-400">My Bookings</span>
        </nav>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total', value: bookings.length, color: 'text-white' },
          { label: 'Confirmed', value: bookings.filter(b => b.status === 'Confirmed').length, color: 'text-blue-400' },
          { label: 'Completed', value: bookings.filter(b => b.status === 'Completed').length, color: 'text-green-400' },
          { label: 'Cancelled', value: bookings.filter(b => b.status === 'Cancelled').length, color: 'text-red-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
            <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
            <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Bookings Yet</h3>
          <p className="text-gray-400 mb-6">You haven&apos;t booked any cars yet.</p>
          <a href="/explore-cars" className="btn-primary">Browse Cars</a>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="card p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Car Image */}
                <div className="w-full sm:w-28 h-28 sm:h-24 rounded-xl overflow-hidden bg-slate-700 flex-shrink-0">
                  <img
                    src={booking.carImage}
                    alt={booking.carName}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200'; }}
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{booking.carName}</h3>
                      <p className="text-gray-400 text-sm">{booking.carType} &middot; {booking.pickupLocation}</p>
                    </div>
                    <span className={statusClass[booking.status] || 'badge-confirmed'}>{booking.status}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">Total Price</p>
                      <p className="text-blue-400 font-bold">${booking.totalPrice}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">Rental Days</p>
                      <p className="text-white font-medium">{booking.rentalDays} day{booking.rentalDays > 1 ? 's' : ''}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">Driver</p>
                      <p className="text-white font-medium">{booking.driverNeeded ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">Booking Date</p>
                      <p className="text-white font-medium">{formatDate(booking.bookingDate)}</p>
                    </div>
                  </div>

                  {booking.specialNote && (
                    <p className="text-gray-500 text-xs mt-2 italic">Note: {booking.specialNote}</p>
                  )}
                </div>

                {/* Actions */}
                {booking.status === 'Confirmed' && (
                  <div className="flex sm:flex-col gap-2 sm:items-end">
                    <button
                      onClick={() => updateStatus(booking._id, 'Completed')}
                      disabled={updating === booking._id}
                      className="text-xs bg-green-600/20 border border-green-500/30 text-green-400 hover:bg-green-600/30 px-3 py-2 rounded-lg transition-colors font-medium flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Complete
                    </button>
                    <button
                      onClick={() => setCancelModal(booking._id)}
                      disabled={updating === booking._id}
                      className="text-xs bg-red-600/20 border border-red-500/30 text-red-400 hover:bg-red-600/30 px-3 py-2 rounded-lg transition-colors font-medium flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {cancelModal && (
        <ConfirmModal
          title="Cancel Booking"
          message="Are you sure you want to cancel this booking? This action cannot be undone."
          confirmText="Yes, Cancel"
          danger
          onConfirm={() => updateStatus(cancelModal, 'Cancelled')}
          onCancel={() => setCancelModal(null)}
        />
      )}
    </div>
  );
}
