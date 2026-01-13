// src/Component/admin/pages/Shipments.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../src/Component/utils/api';
import { toast } from 'react-toastify';
import {
  Package,
  Search,
  Filter,
  MapPin,
  Truck,
  Eye,
  UserPlus,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  X,
  Loader2,
} from 'lucide-react';

const AllShipment = () => {
  const [shipments, setShipments] = useState([]);
  const [deliveryPartners, setDeliveryPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [selectedPartner, setSelectedPartner] = useState('');
  const [assigning, setAssigning] = useState(false);

  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
    page: 1,
    limit: 20,
  });

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    pages: 1,
  });

  useEffect(() => {
    fetchShipments();
    fetchDeliveryPartners();
  }, [filters]);

  const fetchShipments = async () => {
    try {
      setLoading(true);
      const response = await API.get('/admin/shipments', {
        params: filters,
      });

      if (response.data.success) {
        setShipments(response.data.data.shipments || []);
        setPagination(
          response.data.data.pagination || { total: 0, page: 1, pages: 1 },
        );
      }
    } catch (error) {
      console.error('Fetch Shipments Error:', error);
      toast.error('Failed to load shipments');
      setShipments([]);
      setPagination({ total: 0, page: 1, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  const fetchDeliveryPartners = async () => {
    try {
      const response = await API.get('/admin/delivery-partners', {
        params: { status: 'active', limit: 100 },
      });

      if (response.data.success) {
        setDeliveryPartners(
          response.data.data.deliveryPartners || response.data.data || [],
        );
      }
    } catch (error) {
      console.error('Fetch Partners Error:', error);
    }
  };

  const openAssignModal = (shipment) => {
    setSelectedShipment(shipment);
    setSelectedPartner(shipment.assignedTo?._id || '');
    setShowAssignModal(true);
  };

  const handleAssignPartner = async () => {
    if (!selectedPartner) {
      toast.error('Please select a delivery partner');
      return;
    }

    try {
      setAssigning(true);
      const response = await API.post(
        `/admin/shipments/${selectedShipment._id}/assign`,
        {
          deliveryBoyId: selectedPartner,
        },
      );

      if (response.data.success) {
        toast.success('Delivery partner assigned successfully!');
        setShowAssignModal(false);
        fetchShipments();
      }
    } catch (error) {
      console.error('Assign Partner Error:', error);
      toast.error(error.response?.data?.message || 'Failed to assign partner');
    } finally {
      setAssigning(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      assigned: 'bg-purple-100 text-purple-800',
      picked_up: 'bg-indigo-100 text-indigo-800',
      in_transit: 'bg-cyan-100 text-cyan-800',
      out_for_delivery: 'bg-orange-100 text-orange-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      failed: 'bg-red-100 text-red-800',
      returned: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <Clock size={16} />,
      confirmed: <CheckCircle size={16} />,
      assigned: <UserPlus size={16} />,
      picked_up: <Package size={16} />,
      in_transit: <Truck size={16} />,
      out_for_delivery: <MapPin size={16} />,
      delivered: <CheckCircle size={16} />,
      cancelled: <XCircle size={16} />,
      failed: <AlertTriangle size={16} />,
      returned: <AlertTriangle size={16} />,
    };
    return icons[status] || <Package size={16} />;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black italic uppercase text-gray-900 mb-2">
          Shipment <span className="text-red-600">Management</span>
        </h1>
        <p className="text-gray-600 italic">
          View, track & assign delivery partners
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Package size={24} />}
          label="Total Shipments"
          value={pagination.total || 0}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={<Clock size={24} />}
          label="Pending"
          value={shipments.filter((s) => s.status === 'pending').length}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          icon={<Truck size={24} />}
          label="In Transit"
          value={
            shipments.filter((s) =>
              ['in_transit', 'out_for_delivery'].includes(s.status),
            ).length
          }
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          label="Delivered"
          value={shipments.filter((s) => s.status === 'delivered').length}
          color="bg-green-50 text-green-600"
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
                placeholder="Search by tracking code, sender, receiver..."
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
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="assigned">Assigned</option>
            <option value="picked_up">Picked Up</option>
            <option value="in_transit">In Transit</option>
            <option value="out_for_delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-600"></div>
          </div>
        ) : shipments.length === 0 ? (
          <div className="text-center py-20">
            <Package size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold text-lg">
              No shipments found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Tracking Code
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Route
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Delivery Partner
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {shipments.map((shipment, index) => (
                  <motion.tr
                    key={shipment._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Tracking Code */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-black text-sm text-gray-900 font-mono">
                          {shipment.trackingCode}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(shipment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </td>

                    {/* Route */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-gray-900">From:</span>
                          <span className="text-gray-600">
                            {shipment.sender?.address?.city || 'N/A'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-gray-900">To:</span>
                          <span className="text-gray-600">
                            {shipment.receiver?.address?.city || 'N/A'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase ${getStatusColor(
                          shipment.status,
                        )}`}
                      >
                        {getStatusIcon(shipment.status)}
                        {shipment.status.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Delivery Partner */}
                    <td className="px-6 py-4">
                      {shipment.assignedTo ? (
                        <div>
                          <p className="font-bold text-sm text-gray-900">
                            {shipment.assignedTo.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {shipment.assignedTo.phone}
                          </p>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 italic">
                          Not assigned
                        </span>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4">
                      <p className="font-black text-sm text-gray-900">
                        ₹{shipment.pricing?.total?.toFixed(2) || '0.00'}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openAssignModal(shipment)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-bold text-xs hover:bg-red-100 transition-all"
                      >
                        <UserPlus size={16} />
                        {shipment.assignedTo ? 'Reassign' : 'Assign'}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && shipments.length > 0 && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-600 font-medium">
              Showing {(pagination.page - 1) * filters.limit + 1} to{' '}
              {Math.min(pagination.page * filters.limit, pagination.total)} of{' '}
              {pagination.total} shipments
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
      </div>

      {/* Assign Modal */}
      <AnimatePresence>
        {showAssignModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => !assigning && setShowAssignModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black italic uppercase">
                  Assign <span className="text-red-600">Delivery Partner</span>
                </h2>
                <button
                  onClick={() => !assigning && setShowAssignModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  disabled={assigning}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Shipment Info */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-black uppercase text-gray-500 mb-1">
                      Tracking Code
                    </p>
                    <p className="font-black text-gray-900 font-mono">
                      {selectedShipment?.trackingCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-gray-500 mb-1">
                      Status
                    </p>
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-black uppercase ${getStatusColor(
                        selectedShipment?.status,
                      )}`}
                    >
                      {selectedShipment?.status?.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-gray-500 mb-1">
                      From
                    </p>
                    <p className="font-bold text-gray-900">
                      {selectedShipment?.sender?.address?.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-gray-500 mb-1">
                      To
                    </p>
                    <p className="font-bold text-gray-900">
                      {selectedShipment?.receiver?.address?.city}
                    </p>
                  </div>
                </div>
              </div>

              {/* Partner Selection */}
              <div className="mb-6">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-3">
                  Select Delivery Partner
                </label>
                <select
                  value={selectedPartner}
                  onChange={(e) => setSelectedPartner(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-600 outline-none transition-all font-medium"
                  disabled={assigning}
                >
                  <option value="">-- Choose Partner --</option>
                  {deliveryPartners.map((partner) => (
                    <option key={partner._id} value={partner._id}>
                      {partner.name} - {partner.phone} (
                      {partner.stats?.activeShipments || 0} active)
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => !assigning && setShowAssignModal(false)}
                  disabled={assigning}
                  className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignPartner}
                  disabled={assigning || !selectedPartner}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {assigning ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Assigning...
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} />
                      Assign Partner
                    </>
                  )}
                </button>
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

export default AllShipment;
