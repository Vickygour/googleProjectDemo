// src/Component/delivery/Dashboard.jsx - FIXED WITH LIVE MAP BUTTON
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../src/Component/utils/api';
import {
  Truck,
  Package,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle,
  LogOut,
  Map, // ✅ Added Map icon
} from 'lucide-react';

const DeliveryDashboard = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ active: 0, completed: 0, earnings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      console.log('🔄 Fetching delivery orders...');
      const response = await API.get('/delivery/orders');
      console.log('📦 Orders response:', response.data);

      setOrders(response.data.data || []);
      setStats(response.data.stats || {});
    } catch (error) {
      console.error(
        '❌ Orders error:',
        error.response?.status,
        error.response?.data,
      );
      if (error.response?.status === 401) {
        toast.error('Session expired. Redirecting...');
        localStorage.clear();
        navigate('/login');
      } else {
        toast.error('Failed to load orders');
      }
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      console.log('📤 Updating status:', status);
      const response = await API.patch(`/delivery/orders/${orderId}/status`, {
        status,
      });
      toast.success('✅ Status updated!');
      fetchOrders(); // Refresh list
    } catch (error) {
      console.error('❌ Status update error:', error);
      toast.error('Failed to update status');
    }
  };

  // ✅ NEW: Navigate to MapDemo component with order data
  const handleViewMap = (order) => {
    console.log('🗺️ Opening live map for order:', order._id);
    // Pass order data to MapDemo via state/navigation params
    navigate('/map', {
      state: {
        order,
        pickup: order.sender?.address,
        dropoff: order.receiver?.address,
      },
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <Truck className="w-16 h-16 text-emerald-600 animate-spin mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-700">
            Loading your orders...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50">
      {/* Header - unchanged */}
      <header className="bg-white shadow-sm border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-emerald-700 to-green-700 bg-clip-text text-transparent">
                  Delivery Panel
                </h1>
                <p className="text-emerald-700 font-semibold">
                  Active Orders:{' '}
                  <span className="font-black">{stats.active || 0}</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-bold hover:from-red-600 hover:to-red-700 shadow-lg transition-all"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats cards - unchanged */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* ... Stats cards remain exactly the same ... */}
          <div className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-emerald-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Package className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-2">
              Active Orders
            </p>
            <p className="text-4xl font-black text-gray-900">
              {stats.active || 0}
            </p>
          </div>

          <div className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-emerald-200 hover:shadow-2xl hover:-translate-y-2 transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-2">
              Completed
            </p>
            <p className="text-4xl font-black text-gray-900">
              {stats.completed || 0}
            </p>
          </div>

          <div className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-emerald-200 hover:shadow-2xl hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-2">
              Today's Earnings
            </p>
            <p className="text-4xl font-black text-gray-900">
              ₹{stats.earnings || 0}
            </p>
          </div>

          <div className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-emerald-200 hover:shadow-2xl hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110">
                <Clock className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium uppercase tracking-wide mb-2">
              Avg Time
            </p>
            <p className="text-4xl font-black text-gray-900">
              {stats.avgTime || '32'}min
            </p>
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden">
          <div className="p-8 border-b border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50">
            <h3 className="text-3xl font-black text-gray-900 flex items-center gap-4">
              <MapPin size={32} className="text-emerald-600" />
              My Assigned Orders ({orders.length})
            </h3>
          </div>

          <div className="divide-y divide-emerald-100">
            {orders.length === 0 ? (
              <div className="p-20 text-center">
                <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-500 mb-2">
                  No Orders Yet
                </h3>
                <p className="text-gray-400">
                  Orders will appear here when assigned
                </p>
                <button
                  onClick={fetchOrders}
                  className="mt-6 px-8 py-3 bg-emerald-600 text-white rounded-2xl font-semibold hover:bg-emerald-700"
                >
                  Refresh
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id}
                  className="p-8 hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className={`px-6 py-3 rounded-2xl text-sm font-bold shadow-md ${
                            order.status === 'delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : order.status === 'out_for_delivery'
                              ? 'bg-blue-100 text-blue-800'
                              : order.status === 'picked_up'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {order.status?.replace('_', ' ').toUpperCase() ||
                            'ASSIGNED'}
                        </div>
                        <span className="text-3xl font-black text-gray-900">
                          #{order.trackingCode}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8 mb-6">
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-gray-700">
                            📍 Pickup
                          </p>
                          <p className="font-bold text-xl">
                            {order.sender?.name}
                          </p>
                          <p className="text-gray-600">
                            {order.sender?.address?.city || 'N/A'}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-gray-700">
                            📦 Dropoff
                          </p>
                          <p className="font-bold text-xl">
                            {order.receiver?.name}
                          </p>
                          <p className="text-gray-600">
                            {order.receiver?.address?.city || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* ✅ UPDATED: Action buttons with LIVE MAP button */}
                    <div className="flex flex-wrap gap-3 justify-end items-end">
                      {/* 🗺️ NEW LIVE MAP BUTTON - Always available */}
                      <button
                        onClick={() => handleViewMap(order)}
                        className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center gap-2 group"
                      >
                        <Map
                          size={20}
                          className="group-hover:scale-110 transition-transform"
                        />
                        Live Map
                      </button>

                      <button
                        onClick={() => updateStatus(order._id, 'picked_up')}
                        disabled={
                          order.status === 'delivered' ||
                          order.status === 'picked_up'
                        }
                        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                      >
                        <Package size={20} />
                        Pickup
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(order._id, 'out_for_delivery')
                        }
                        disabled={order.status !== 'picked_up'}
                        className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                      >
                        <Truck size={20} />
                        Out for Delivery
                      </button>

                      <button
                        onClick={() => updateStatus(order._id, 'delivered')}
                        disabled={order.status !== 'out_for_delivery'}
                        className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:from-emerald-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                      >
                        <CheckCircle size={20} />
                        Delivered
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
