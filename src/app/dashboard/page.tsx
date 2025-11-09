'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { FiPackage, FiCheckCircle, FiClock, FiDollarSign, FiStar } from 'react-icons/fi';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
      return;
    }

    if (user) {
      fetchDashboardData();
    }
  }, [user, authLoading, router]);

  const fetchDashboardData = async () => {
    try {
      const response = await api.getClientDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return null;
  }

  const stats = dashboardData.stats || {};

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-bossiz">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-primary">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">Here's an overview of your travel activity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Bookings</p>
                <p className="text-3xl font-bold text-primary mt-1">{stats.total_bookings || 0}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <FiPackage className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Confirmed</p>
                <p className="text-3xl font-bold text-accent mt-1">{stats.confirmed_bookings || 0}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <FiCheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">{stats.pending_bookings || 0}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <FiClock className="text-orange-600" size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Loyalty Points</p>
                <p className="text-3xl font-bold text-premium mt-1">{stats.loyalty_points || 0}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <FiStar className="text-premium" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card mb-8">
          <h2 className="text-2xl font-heading font-bold text-primary mb-6">Recent Bookings</h2>
          {dashboardData.recent_bookings && dashboardData.recent_bookings.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.recent_bookings.map((booking: any) => (
                <div key={booking.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-bossiz">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-primary">{booking.booking_reference}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Travel Date: {new Date(booking.travel_date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        Quantity: {booking.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-accent">{booking.total_price} {booking.currency}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'pending' ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {booking.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No bookings yet. Start exploring!</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => router.push('/flights')}
            className="card text-center hover:scale-105 transition-all"
          >
            <div className="text-4xl mb-4">✈️</div>
            <h3 className="font-heading font-bold text-primary">Book a Flight</h3>
          </button>

          <button
            onClick={() => router.push('/hotels')}
            className="card text-center hover:scale-105 transition-all"
          >
            <div className="text-4xl mb-4">🏨</div>
            <h3 className="font-heading font-bold text-primary">Find Hotels</h3>
          </button>

          <button
            onClick={() => router.push('/cars')}
            className="card text-center hover:scale-105 transition-all"
          >
            <div className="text-4xl mb-4">🚗</div>
            <h3 className="font-heading font-bold text-primary">Rent a Car</h3>
          </button>
        </div>
      </div>
    </div>
  );
}
