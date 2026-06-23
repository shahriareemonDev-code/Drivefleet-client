'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import LoadingSpinner, { PageLoader } from '../../components/LoadingSpinner';

const CAR_TYPES = ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Truck', 'Van'];

export default function AddCarPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    carName: '',
    dailyRentPrice: '',
    carType: 'SUV',
    imageUrl: '',
    seatCapacity: '',
    pickupLocation: '',
    description: '',
    availabilityStatus: 'Available',
  });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading) return <PageLoader />;
  if (!user) return null;

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (e.target.name === 'imageUrl') setPreview(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/api/cars', form);
      toast.success('Car added successfully!');
      router.push('/my-added-cars');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to add car.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'carName', label: 'Car Name', type: 'text', placeholder: 'e.g. Toyota Camry', col: 1 },
    { name: 'dailyRentPrice', label: 'Daily Rent Price ($)', type: 'number', placeholder: 'e.g. 45', col: 1 },
    { name: 'seatCapacity', label: 'Seat Capacity', type: 'number', placeholder: 'e.g. 5', col: 1 },
    { name: 'pickupLocation', label: 'Pickup Location', type: 'text', placeholder: 'e.g. Dhaka', col: 1 },
    { name: 'imageUrl', label: 'Image URL', type: 'url', placeholder: 'https://...', col: 2 },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Manage Fleet</span>
        <h1 className="text-4xl font-black text-white mt-2 mb-3">Add Car</h1>
        <nav className="text-sm text-gray-400">
          <span>Home</span><span className="mx-2">/</span>
          <span className="text-blue-400">Add Car</span>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Car Name */}
                <div>
                  <label className="label">Car Name</label>
                  <input type="text" name="carName" value={form.carName} onChange={handleChange} placeholder="e.g. Toyota Camry" required className="input-field" />
                </div>

                {/* Daily Rent Price */}
                <div>
                  <label className="label">Daily Rent Price ($)</label>
                  <input type="number" name="dailyRentPrice" value={form.dailyRentPrice} onChange={handleChange} placeholder="e.g. 45" min="1" required className="input-field" />
                </div>

                {/* Car Type */}
                <div>
                  <label className="label">Car Type</label>
                  <select name="carType" value={form.carType} onChange={handleChange} required className="select-field">
                    {CAR_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                {/* Seat Capacity */}
                <div>
                  <label className="label">Seat Capacity</label>
                  <input type="number" name="seatCapacity" value={form.seatCapacity} onChange={handleChange} placeholder="e.g. 5" min="1" max="12" required className="input-field" />
                </div>

                {/* Pickup Location */}
                <div>
                  <label className="label">Pickup Location</label>
                  <input type="text" name="pickupLocation" value={form.pickupLocation} onChange={handleChange} placeholder="e.g. Dhaka" required className="input-field" />
                </div>

                {/* Availability Status */}
                <div>
                  <label className="label">Availability Status</label>
                  <select name="availabilityStatus" value={form.availabilityStatus} onChange={handleChange} className="select-field">
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="label">Image URL</label>
                <input type="url" name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://images.example.com/car.jpg" required className="input-field" />
                <p className="text-xs text-gray-500 mt-1">Use imgbb.com or postimages.org to host your image</p>
              </div>

              {/* Description */}
              <div>
                <label className="label">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the car features, condition, and any special notes..."
                  rows={4}
                  required
                  className="input-field resize-none"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base">
                {loading
                  ? <><LoadingSpinner size="sm" /><span>Adding Car...</span></>
                  : <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Car
                    </>
                }
              </button>
            </form>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="space-y-5">
          {/* Image Preview */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4 text-sm">Preview</h3>
            <div className="h-44 rounded-xl overflow-hidden bg-slate-700 mb-4">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = ''; setPreview(''); }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-600 gap-2">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-xs">Image preview</p>
                </div>
              )}
            </div>
            <p className="text-white font-semibold truncate">{form.carName || 'Car Name'}</p>
            <p className="text-blue-400 font-bold text-lg mt-1">
              {form.dailyRentPrice ? `$${form.dailyRentPrice}` : '$0'}
              <span className="text-gray-400 font-normal text-sm">/day</span>
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded-full border border-slate-600">
                {form.carType}
              </span>
              <span className={form.availabilityStatus === 'Available' ? 'badge-available' : 'badge-unavailable'}>
                {form.availabilityStatus}
              </span>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-5">
            <h3 className="text-blue-400 font-semibold mb-3 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Tips for a great listing
            </h3>
            <ul className="text-gray-400 text-xs space-y-2">
              {['Use a clear, high-quality car photo', 'Set a competitive daily price', 'Write a detailed description', 'Specify the exact pickup location'].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
