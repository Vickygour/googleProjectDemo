import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API from '../../src/Component/utils/api'; // Your axios instance
import { toast } from 'react-toastify';
import {
  Package,
  Truck,
  CheckCircle,
  XCircle,
  TrendingUp,
  Eye,
  MapPin,
  Clock,
  DollarSign,
  Users,
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalShipments: 0,
    activeDeliveries: 0,
    delivered: 0,
    cancelled: 0,
  });
  const [revenue, setRevenue] = useState({ thisMonth: 0 });
  const [recentShipments, setRecentShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Data
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await API.get('/admin/dashboard/stats');

      if (response.data.success) {
        const { stats, revenue, recentShipments } = response.data.data;
        setStats(stats);
        setRevenue(revenue);
        setRecentShipments(recentShipments);
      }
    } catch (error) {
      console.error('Dashboard Error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format amount in crores/lakhs
  const formatAmount = (amount) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Crore`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} Lakh`;
    } else {
      return formatCurrency(amount);
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      assigned: 'bg-purple-100 text-purple-800',
      picked_up: 'bg-indigo-100 text-indigo-800',
      in_transit: 'bg-orange-100 text-orange-800',
      out_for_delivery: 'bg-cyan-100 text-cyan-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      failed: 'bg-red-100 text-red-800',
      returned: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black italic uppercase text-gray-900 mb-2">
            Admin <span className="text-red-600">Dashboard</span>
          </h1>
          <p className="text-gray-600 italic">
            Complete control over shipments, partners & payments
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={<Package size={24} />}
            label="Total Shipments"
            value={stats.totalShipments.toLocaleString()}
            bgColor="bg-blue-50"
            iconColor="text-blue-600"
            badge="LIVE"
          />
          <StatsCard
            icon={<Truck size={24} />}
            label="Active Deliveries"
            value={stats.activeDeliveries.toLocaleString()}
            bgColor="bg-orange-50"
            iconColor="text-orange-600"
            badge="LIVE"
          />
          <StatsCard
            icon={<CheckCircle size={24} />}
            label="Delivered"
            value={stats.delivered.toLocaleString()}
            bgColor="bg-green-50"
            iconColor="text-green-600"
            badge="LIVE"
          />
          <StatsCard
            icon={<XCircle size={24} />}
            label="Cancelled"
            value={stats.cancelled.toLocaleString()}
            bgColor="bg-red-50"
            iconColor="text-red-600"
            badge="LIVE"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Revenue Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 text-white shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-2xl">
                <DollarSign size={24} />
              </div>
              <div>
                <p className="text-white/80 text-xs font-black uppercase tracking-widest">
                  Revenue Snapshot
                </p>
                <h3 className="text-3xl font-black italic">
                  {formatAmount(revenue.thisMonth)}
                </h3>
              </div>
            </div>
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">
              This Month
            </p>
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-3/4"></div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <TrendingUp size={16} />
              <span className="text-sm font-bold">+12.5% from last month</span>
            </div>
          </motion.div>

          {/* Recent Shipments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-xl">
                  <Clock className="text-red-600" size={20} />
                </div>
                <h3 className="text-xl font-black italic uppercase">
                  Recent Shipments
                </h3>
              </div>
              <button className="text-xs font-black uppercase text-red-600 hover:text-red-700 transition-all">
                View All →
              </button>
            </div>

            {recentShipments.length === 0 ? (
              <div className="text-center py-12">
                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-bold">No recent shipments</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {recentShipments.map((shipment, index) => (
                  <motion.div
                    key={shipment._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all cursor-pointer group"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-black text-sm uppercase text-gray-900">
                          {shipment.trackingCode}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${getStatusColor(
                            shipment.status,
                          )}`}
                        >
                          {shipment.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <MapPin size={14} />
                        <span className="font-bold">
                          {shipment.sender.address.city} →{' '}
                          {shipment.receiver.address.city}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-gray-900">
                        {formatCurrency(shipment.pricing.total)}
                      </p>
                      <button className="text-red-600 opacity-0 group-hover:opacity-100 transition-all text-xs font-bold uppercase flex items-center gap-1">
                        <Eye size={12} /> View
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <button className="bg-red-600 text-white py-5 rounded-2xl font-black uppercase italic text-sm hover:bg-red-700 transition-all shadow-lg">
            View All Shipments
          </button>
          <button className="bg-white border-2 border-gray-200 text-gray-900 py-5 rounded-2xl font-black uppercase italic text-sm hover:border-red-600 hover:text-red-600 transition-all">
            Pending Approvals
          </button>
        </div>
      </div>
    </div>
  );
};

// Stats Card Component
const StatsCard = ({ icon, label, value, bgColor, iconColor, badge }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-all relative overflow-hidden"
    >
      {badge && (
        <div className="absolute top-3 right-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
          </span>
        </div>
      )}

      <div className={`inline-flex p-3 rounded-2xl ${bgColor} mb-4`}>
        <div className={iconColor}>{icon}</div>
      </div>

      <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
        {label}
      </p>
      <h2 className="text-4xl font-black italic text-gray-900">{value}</h2>
    </motion.div>
  );
};

export default AdminDashboard;
