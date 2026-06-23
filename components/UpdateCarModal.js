'use client';

import { useState, useEffect } from 'react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import LoadingSpinner from './LoadingSpinner';

export default function UpdateCarModal({ car, onClose, onUpdated }) {
  const [form, setForm] = useState({
    carName: car.carName || '',
    dailyRentPrice: car.dailyRentPrice || '',
    carType: car.carType || '',
    imageUrl: car.imageUrl || '',
    seatCapacity: car.seatCapacity || '',
    pickupLocation: car.pickupLocation || '',
    description: car.description || '',
    availabilityStatus: car.availabilityStatus || 'Available',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put(`/api/cars/${car._id}`, form);
      toast.success('Car updated successfully!');
      onUpdated(data.car);
      onClose();
    } catch (error) {
      const msg = error.response?.data?.message || 'Update failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'carName', label: 'Car Name', type: 'text', placeholder: 'e.g. Toyota Camry' },
    { name: 'dailyRentPrice', label: 'Daily Rent Price ($)', type: 'number', placeholder: 'e.g. 45' },
    { name: 'imageUrl', label: 'Image URL', type: 'url', placeholder: 'https://...' },
    { name: 'seatCapacity', label: 'Seat Capacity', type: 'number', placeholder: 'e.g. 5' },
    { name: 'pickupLocation', label: 'Pickup Location', type: 'text', placeholder: 'e.g. Dhaka' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop overflow-y-auto"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-lg shadow-2xl modal-content my-4">
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <div>
            <h2 className="text-xl font-bold text-white">Update Car</h2>
            <p className="text-gray-400 text-sm mt-0.5">Edit your car listing details</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="label">{f.label}</label>
              <input
                type={f.type}
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                placeholder={f.placeholder}
                required
                className="input-field"
              />
            </div>
          ))}

          <div>
            <label className="label">Car Type</label>
            <select name="carType" value={form.carType} onChange={handleChange} required className="select-field">
              {['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Truck', 'Van'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Availability Status</label>
            <select name="availabilityStatus" value={form.availabilityStatus} onChange={handleChange} className="select-field">
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              required
              className="input-field resize-none"
              placeholder="Describe the car..."
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
            {loading ? <><LoadingSpinner size="sm" /><span>Updating...</span></> : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
