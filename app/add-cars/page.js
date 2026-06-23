'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import { PageLoader } from '../../components/LoadingSpinner';
import UpdateCarModal from '../../components/UpdateCarModal';
import ConfirmModal from '../../components/ConfirmModal';

export default function MyAddedCarsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editCar, setEditCar] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    api.get('/cars/my-cars')
      .then(({ data }) => setCars(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) return <PageLoader />;
  if (!user) return null;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/cars/${deleteId}`);
      setCars((prev) => prev.filter((c) => c._id !== deleteId));
      toast.success('Car deleted successfully!');
      setDeleteId(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const handleUpdated = (updatedCar) => {
    setCars((prev) => prev.map((c) => c._id === updatedCar._id ? updatedCar : c));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
        <div>
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">My Fleet</span>
          <h1 className="text-4xl font-black text-white mt-2 mb-3">My Added Cars</h1>
          <nav className="text-sm text-gray-400">
            <span>Home</span><span className="mx-2">/</span>
            <span className="text-blue-400">My Added Cars</span>
          </nav>
        </div>
        <Link href="/add-car" className="btn-primary flex-shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Car
        </Link>
      </div>

      {cars.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Cars Listed Yet</h3>
          <p className="text-gray-400 mb-6">You haven&apos;t added any cars to the platform.</p>
          <Link href="/add-car" className="btn-primary">Add Your First Car</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car._id} className="card flex flex-col group hover:border-blue-500/50 transition-all duration-300">
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-slate-700">
                <img
                  src={car.imageUrl}
                  alt={car.carName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400'; }}
                />
                <div className="absolute top-3 left-3">
                  <span className={car.availabilityStatus === 'Available' ? 'badge-available' : 'badge-unavailable'}>
                    {car.availabilityStatus}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm rounded-lg px-2.5 py-1">
                  <span className="text-blue-400 font-bold text-sm">${car.dailyRentPrice}</span>
                  <span className="text-gray-400 text-xs">/day</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-bold text-lg leading-tight">{car.carName}</h3>
                  <span className="text-xs bg-slate-700 text-gray-300 px-2.5 py-1 rounded-full border border-slate-600 flex-shrink-0">
                    {car.carType}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {car.seatCapacity} Seats
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {car.pickupLocation}
                  </span>
                </div>

                <p className="text-gray-500 text-xs mb-4">{car.bookingCount} booking{car.bookingCount !== 1 ? 's' : ''}</p>

                {/* Actions */}
                <div className="mt-auto flex gap-3">
                  <button
                    onClick={() => setEditCar(car)}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600/30 hover:text-blue-300 py-2.5 rounded-xl transition-colors font-medium text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteId(car._id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600/20 border border-red-500/30 text-red-400 hover:bg-red-600/30 hover:text-red-300 py-2.5 rounded-xl transition-colors font-medium text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editCar && (
        <UpdateCarModal
          car={editCar}
          onClose={() => setEditCar(null)}
          onUpdated={handleUpdated}
        />
      )}

      {deleteId && (
        <ConfirmModal
          title="Delete Car"
          message="Are you sure you want to delete this car listing? This action cannot be undone."
          confirmText={deleting ? 'Deleting...' : 'Delete Car'}
          danger
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
