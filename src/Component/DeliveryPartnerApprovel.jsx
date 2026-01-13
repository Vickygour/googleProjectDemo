// src/Component/admin/pages/DeliveryPartners.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../src/Component/utils/api';
import { toast } from 'react-toastify';
import {
  Truck,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Phone,
  Mail,
  Package,
  CheckCircle,
  XCircle,
  TrendingUp,
  Loader2,
  X,
} from 'lucide-react';

const DeliveryPartners = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
    page: 1,
    limit: 20,
  });

  // ✅ FIX: Initialize pagination with default values
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    vehicleType: 'bike',
    licenseNumber: '',
    vehicleNumber: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPartners();
  }, [filters]);

  const fetchPartners = async () => {
    try {
      setLoading(true);
      const response = await API.get('/admin/delivery-partners', {
        params: filters,
      });

      console.log('API Response:', response.data); // Debug log

      if (response.data.success) {
        // ✅ FIX: Handle both response structures
        const partnersData =
          response.data.data.deliveryPartners || response.data.data || [];

        const paginationData = response.data.data.pagination || {
          total: Array.isArray(response.data.data)
            ? response.data.data.length
            : 0,
          page: 1,
          pages: 1,
        };

        setPartners(partnersData);
        setPagination(paginationData);
      }
    } catch (error) {
      console.error('Fetch Partners Error:', error);
      toast.error('Failed to load delivery partners');
      setPartners([]);
      setPagination({ total: 0, page: 1, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePartner = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      setSubmitting(true);
      const response = await API.post(
        '/admin/delivery-partners/create',
        formData,
      );

      if (response.data.success) {
        toast.success('Delivery partner created successfully!');
        setShowCreateModal(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          password: '',
          vehicleType: 'bike',
          licenseNumber: '',
          vehicleNumber: '',
        });
        fetchPartners();
      }
    } catch (error) {
      console.error('Create Partner Error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ FIXED: Better error handling aur confirm dialogs
  const handleToggleStatus = async (id, currentStatus) => {
    const action = currentStatus ? 'deactivate' : 'activate';

    if (
      !window.confirm(
        `Are you sure you want to ${action} this delivery partner?`,
      )
    ) {
      return;
    }

    try {
      const response = await API.patch(
        `/admin/delivery-partners/${id}/toggle-status`,
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchPartners(); // Refresh list
      }
    } catch (error) {
      console.error('Toggle Status Error:', error);
      toast.error(
        error.response?.data?.message || `Failed to ${action} delivery partner`,
      );
    }
  };

  const handleDeletePartner = async (id, name) => {
    if (
      !window.confirm(`Delete "${name}" permanently? This cannot be undone.`)
    ) {
      return;
    }

    try {
      const response = await API.delete(`/admin/delivery-partners/${id}`);

      if (response.data.success) {
        toast.success(
          response.data.message || 'Delivery partner deleted successfully',
        );
        fetchPartners(); // Refresh list
      }
    } catch (error) {
      console.error('Delete Partner Error:', error);
      toast.error(
        error.response?.data?.message || 'Failed to delete delivery partner',
      );
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black italic uppercase text-gray-900 mb-2">
            Delivery <span className="text-red-600">Partners</span>
          </h1>
          <p className="text-gray-600 italic">
            Manage delivery team & performance
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg"
        >
          <Plus size={18} />
          Add New Partner
        </button>
      </div>

      {/* Stats Cards - ✅ Safe access with || 0 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Truck size={24} />}
          label="Total Partners"
          value={pagination.total || 0}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          label="Active"
          value={partners.filter((p) => p.isActive).length || 0}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          icon={<XCircle size={24} />}
          label="Inactive"
          value={partners.filter((p) => !p.isActive).length || 0}
          color="bg-gray-50 text-gray-600"
        />
        <StatCard
          icon={<Package size={24} />}
          label="Active Shipments"
          value={partners.reduce(
            (acc, p) => acc + (p.stats?.activeShipments || 0),
            0,
          )}
          color="bg-orange-50 text-orange-600"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by name, email, phone..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value, page: 1 })
                }
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
              />
            </div>
          </div>

          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value, page: 1 })
            }
            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
        </div>
      </div>

      {/* Partners Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-600"></div>
        </div>
      ) : partners.length === 0 ? (
        <div className="bg-white rounded-2xl p-20 text-center shadow-md">
          <Truck size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-bold text-lg">
            No delivery partners found
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all"
          >
            Add First Partner
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all relative overflow-hidden"
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                {partner.isActive ? (
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-black uppercase rounded-full">
                    Active
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-black uppercase rounded-full">
                    Inactive
                  </span>
                )}
              </div>

              {/* Avatar */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg">
                  {partner.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-900 mb-1">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                    {partner.vehicleType || 'Bike'} Delivery
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-gray-400" />
                  <span className="font-medium text-gray-700">
                    {partner.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-gray-400" />
                  <span className="font-medium text-gray-700 truncate">
                    {partner.email}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-2xl font-black text-gray-900">
                    {partner.stats?.activeShipments || 0}
                  </p>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Active
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black text-green-600">
                    {partner.stats?.completedDeliveries || 0}
                  </p>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Completed
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black text-gray-900">
                    {partner.stats?.totalAssigned || 0}
                  </p>
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Total
                  </p>
                </div>
              </div>

              {/* Actions */}
              {/* Actions - UPDATED */}
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() =>
                    handleToggleStatus(partner._id, partner.isActive)
                  }
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                    partner.isActive
                      ? 'bg-red-50 hover:bg-red-100 text-red-700 border border-red-200'
                      : 'bg-green-50 hover:bg-green-100 text-green-700 border border-green-200'
                  }`}
                  disabled={loading}
                >
                  {partner.isActive ? (
                    <>
                      <ToggleRight size={16} />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <ToggleLeft size={16} />
                      Activate
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleDeletePartner(partner._id, partner.name)}
                  className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all hover:scale-105"
                  title="Delete Partner"
                  disabled={loading}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination - ✅ Check if partners exist */}
      {!loading && partners.length > 0 && (
        <div className="mt-6 flex items-center justify-between bg-white rounded-2xl p-6 shadow-md">
          <p className="text-sm text-gray-600 font-medium">
            Showing {(pagination.page - 1) * filters.limit + 1} to{' '}
            {Math.min(pagination.page * filters.limit, pagination.total)} of{' '}
            {pagination.total} partners
          </p>
          <div className="flex gap-2">
            <button
              disabled={pagination.page === 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg font-bold text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Previous
            </button>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
              className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Create Partner Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => !submitting && setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black italic uppercase">
                  Add New <span className="text-red-600">Partner</span>
                </h2>
                <button
                  onClick={() => !submitting && setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  disabled={submitting}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleCreatePartner} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                    required
                    disabled={submitting}
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="email@example.com"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="9876543210"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                      required
                      disabled={submitting}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                    Password *
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Minimum 6 characters"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                    minLength={6}
                    required
                    disabled={submitting}
                  />
                </div>

                {/* Vehicle Type */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                    Vehicle Type
                  </label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                    disabled={submitting}
                  >
                    <option value="bike">Bike</option>
                    <option value="scooter">Scooter</option>
                    <option value="van">Van</option>
                    <option value="truck">Truck</option>
                    <option value="car">Car</option>
                  </select>
                </div>

                {/* License & Vehicle Number */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                      License Number
                    </label>
                    <input
                      type="text"
                      value={formData.licenseNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          licenseNumber: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="DL-1234567890"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium uppercase"
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                      Vehicle Number
                    </label>
                    <input
                      type="text"
                      value={formData.vehicleNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          vehicleNumber: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="DL-01-AB-1234"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium uppercase"
                      disabled={submitting}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-red-600 text-white py-4 rounded-xl font-black uppercase italic hover:bg-red-700 transition-all shadow-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={20} />
                      Create Partner
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ icon, label, value, color }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className={`inline-flex p-3 rounded-2xl ${color} mb-4`}>{icon}</div>
      <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2">
        {label}
      </p>
      <h3 className="text-3xl font-black text-gray-900">{value}</h3>
    </div>
  );
};

export default DeliveryPartners;
