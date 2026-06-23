'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '../../lib/api';
import CarCard from '../../components/CarCard';
import { PageLoader } from '../../components/LoadingSpinner';

export default function ExploreCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false);

  const fetchCars = useCallback(async (query = '') => {
    setSearching(true);

    try {
      const params = new URLSearchParams();

      if (query.trim()) {
        params.append('search', query.trim());
      }

      const { data } = await api.get(`/cars?${params.toString()}`);

      console.log('Cars:', data);
      setCars(data);
    } catch (error) {
      console.error('Fetch cars error:', error);
    } finally {
      setSearching(false);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCars(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, fetchCars]);

  if (loading) return <PageLoader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
          Browse Fleet
        </span>
        <h1 className="text-4xl font-black text-white mt-2 mb-3">
          Explore Cars
        </h1>
      </div>

      {/* Search */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 mb-8">
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <input
            type="text"
            placeholder="Search by model or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-11"
          />

          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-400 text-sm">
          {searching
            ? 'Searching...'
            : `${cars.length} car${cars.length !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {/* Cars Grid */}
      {searching ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 rounded-full border-2 border-slate-600 border-t-blue-500 animate-spin" />
        </div>
      ) : cars.length === 0 ? (
        <div className="text-center py-20">
          <h3 className="text-xl font-bold text-white mb-2">
            No Cars Found
          </h3>
          <p className="text-gray-400 mb-6">
            Try adjusting your search criteria.
          </p>

          <button
            onClick={() => setSearch('')}
            className="btn-primary"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}