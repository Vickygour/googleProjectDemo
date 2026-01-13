// src/Component/admin/pages/Customers.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../src/Component/utils/api'; // ✅ Fixed import path
import { toast } from 'react-toastify';
import {
  Users,
  Search,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Package,
  TrendingUp,
  Ban,
  CheckCircle,
  X,
  Loader2,
  Download,
  Copy,
} from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [customerLoading, setCustomerLoading] = useState(false);

  // ✅ Fixed: Initialize pagination properly
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
  });

  const [filters, setFilters] = useState({
    role: 'user',
    search: '',
    page: 1,
    limit: 20,
  });

  useEffect(() => {
    fetchCustomers();
  }, [filters]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await API.get('/admin/users', {
        params: filters,
      });

      if (response.data.success) {
        setCustomers(response.data.data.users || []);
        setPagination(
          response.data.data.pagination || { total: 0, page: 1, pages: 1 },
        );
      }
    } catch (error) {
      console.error('Fetch Customers Error:', error);
      toast.error('Failed to load customers');
      setCustomers([]);
      setPagination({ total: 0, page: 1, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  const viewCustomer = async (customerId) => {
    try {
      setCustomerLoading(true);
      const response = await API.get(`/admin/users/${customerId}`);

      if (response.data.success) {
        setSelectedCustomer(response.data.data);
        setShowViewModal(true);
      }
    } catch (error) {
      console.error('Fetch Customer Error:', error);
      toast.error('Failed to load customer details');
    } finally {
      setCustomerLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.info('Copied to clipboard!');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getRoleBadge = (role) => {
    const badges = {
      user: 'bg-blue-100 text-blue-800',
      admin: 'bg-purple-100 text-purple-800',
      delivery_boy: 'bg-green-100 text-green-800',
      deliveryman: 'bg-orange-100 text-orange-800',
    };
    return badges[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black italic uppercase text-gray-900 mb-2">
          Customer <span className="text-red-600">Management</span>
        </h1>
        <p className="text-gray-600 italic">
          View and manage all registered customers
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Users size={24} />}
          label="Total Customers"
          value={pagination.total || 0}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          label="Active Users"
          value={customers.filter((c) => c.isActive).length}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          icon={<Package size={24} />}
          label="With Orders"
          value={customers.filter((c) => c.totalOrders > 0).length}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          icon={<TrendingUp size={24} />}
          label="New This Month"
          value={
            customers.filter(
              (c) => new Date(c.createdAt).getMonth() === new Date().getMonth(),
            ).length
          }
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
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

      {/* Customers Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-600"></div>
          </div>
        ) : customers.length === 0 ? (
          <div className="text-center py-20">
            <Users size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold text-lg">
              No customers found
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                      Registered
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                      Status
                    </th>
                 
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {customers.map((customer, index) => (
                    <motion.tr
                      key={customer._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => viewCustomer(customer._id)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-black">
                            {customer.name?.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="font-black text-sm text-gray-900">
                              {customer.name || 'N/A'}
                            </p>
                            <p className="text-xs text-gray-500 font-medium">
                              ID: {customer._id.slice(-6)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail size={14} className="text-gray-400" />
                            <span className="font-medium text-gray-700 truncate max-w-[150px]">
                              {customer.email || 'N/A'}
                            </span>
                          </div>
                          {customer.phone && (
                            <div className="flex items-center gap-2 text-sm">
                              <Phone size={14} className="text-gray-400" />
                              <span className="font-medium text-gray-700">
                                {customer.phone}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar size={14} className="text-gray-400" />
                          <span className="font-medium text-gray-700">
                            {formatDate(customer.createdAt)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {customer.isActive ? (
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-black uppercase rounded-full">
                            Active
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-black uppercase rounded-full">
                            Blocked
                          </span>
                        )}
                      </td>
                     
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {!loading && customers.length > 0 && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-600 font-medium">
                  Showing {(pagination.page - 1) * filters.limit + 1} to{' '}
                  {Math.min(pagination.page * filters.limit, pagination.total)}{' '}
                  of {pagination.total} customers
                </p>
                <div className="flex gap-2">
                  <button
                    disabled={pagination.page === 1}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page - 1 })
                    }
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg font-bold text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Previous
                  </button>
                  <button
                    disabled={pagination.page >= pagination.pages}
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page + 1 })
                    }
                    className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ✅ Customer View Modal */}
      <AnimatePresence>
        {showViewModal && selectedCustomer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowViewModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg">
                      {selectedCustomer.name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-gray-900">
                        {selectedCustomer.name || 'N/A'}
                      </h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span
                          className={`px-3 py-1 ${getRoleBadge(
                            selectedCustomer.role,
                          )} text-xs font-black uppercase rounded-full`}
                        >
                          {selectedCustomer.role || 'user'}
                        </span>
                        {selectedCustomer.isActive ? (
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-black uppercase rounded-full">
                            Active
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-black uppercase rounded-full">
                            Blocked
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(selectedCustomer._id)}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
                      title="Copy ID"
                    >
                      <Copy size={18} />
                    </button>
                    <button
                      onClick={() => setShowViewModal(false)}
                      className="p-3 hover:bg-gray-100 rounded-xl transition-all"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-black uppercase text-gray-700 mb-4 flex items-center gap-2">
                      <Mail size={20} className="text-red-600" />
                      Contact Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <span className="font-medium">Email:</span>
                        <div className="text-right">
                          <p className="font-black text-gray-900 break-all">
                            {selectedCustomer.email || 'N/A'}
                          </p>
                          <button
                            onClick={() =>
                              copyToClipboard(selectedCustomer.email)
                            }
                            className="text-xs text-blue-600 hover:text-blue-700 mt-1"
                          >
                            Copy Email
                          </button>
                        </div>
                      </div>
                      {selectedCustomer.phone && (
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <span className="font-medium">Phone:</span>
                          <div className="text-right">
                            <p className="font-black text-gray-900">
                              {selectedCustomer.phone}
                            </p>
                            <button
                              onClick={() =>
                                copyToClipboard(selectedCustomer.phone)
                              }
                              className="text-xs text-blue-600 hover:text-blue-700 mt-1"
                            >
                              Copy Phone
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-black uppercase text-gray-700 mb-4 flex items-center gap-2">
                      <Calendar size={20} className="text-red-600" />
                      Account Details
                    </h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex justify-between items-start">
                          <span className="font-medium">Joined:</span>
                          <p className="font-black text-sm text-gray-900">
                            {formatDate(selectedCustomer.createdAt)}
                          </p>
                        </div>
                      </div>
                      {selectedCustomer.lastLogin && (
                        <div className="p-4 bg-gray-50 rounded-xl">
                          <div className="flex justify-between items-start">
                            <span className="font-medium">Last Login:</span>
                            <p className="font-black text-sm text-gray-900">
                              {formatDate(selectedCustomer.lastLogin)}
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex justify-between items-start">
                          <span className="font-medium">Total Orders:</span>
                          <p className="font-black text-sm text-gray-900">
                            {selectedCustomer.totalOrders || 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address & Other Info */}
                {selectedCustomer.address && (
                  <div>
                    <h3 className="text-xl font-black uppercase text-gray-700 mb-4 flex items-center gap-2">
                      <MapPin size={20} className="text-red-600" />
                      Address
                    </h3>
                    <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-bold text-gray-900 mb-1">
                            Street:
                          </p>
                          <p className="text-gray-700">
                            {selectedCustomer.address.street || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 mb-1">City:</p>
                          <p className="text-gray-700">
                            {selectedCustomer.address.city || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 mb-1">State:</p>
                          <p className="text-gray-700">
                            {selectedCustomer.address.state || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 mb-1">
                            Pincode:
                          </p>
                          <p className="text-gray-700">
                            {selectedCustomer.address.pincode || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Vehicle Info (for delivery boys) */}
                {['delivery_boy', 'deliveryman'].includes(
                  selectedCustomer.role,
                ) &&
                  selectedCustomer.vehicleType && (
                    <div>
                      <h3 className="text-xl font-black uppercase text-gray-700 mb-4 flex items-center gap-2">
                        <Truck size={20} className="text-red-600" />
                        Vehicle Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-orange-50 rounded-2xl border border-orange-200">
                        <div>
                          <p className="font-bold text-gray-900 mb-2">
                            Vehicle Type:
                          </p>
                          <span className="px-3 py-1 bg-orange-200 text-orange-800 text-sm font-black uppercase rounded-full">
                            {selectedCustomer.vehicleType}
                          </span>
                        </div>
                        {selectedCustomer.licenseNumber && (
                          <div>
                            <p className="font-bold text-gray-900 mb-2">
                              License No:
                            </p>
                            <p className="font-mono text-sm font-black text-gray-800">
                              {selectedCustomer.licenseNumber}
                            </p>
                          </div>
                        )}
                        {selectedCustomer.vehicleNumber && (
                          <div>
                            <p className="font-bold text-gray-900 mb-2">
                              Vehicle No:
                            </p>
                            <p className="font-mono text-sm font-black text-gray-800 uppercase">
                              {selectedCustomer.vehicleNumber}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
              </div>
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

export default Customers;
