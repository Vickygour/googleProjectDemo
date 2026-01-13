import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  User,
  Phone,
  Mail,
  Package,
  Truck,
  IndianRupee,
  Clock,
  XCircle,
  CheckCircle,
} from "lucide-react";

/* ---------------- DEMO SHIPMENT DATA ---------------- */
const shipment = {
  id: "LM-9K2A1-IN",
  status: "In Transit",
  sender: {
    name: "Rahul Verma",
    phone: "9876543210",
    email: "rahul@gmail.com",
    address: "Karol Bagh, Delhi - 110005",
  },
  receiver: {
    name: "Amit Singh",
    phone: "9123456789",
    email: "amit@gmail.com",
    address: "Andheri East, Mumbai - 400069",
  },
  package: {
    weight: "5 KG",
    description: "Electronics",
    method: "Express Air",
  },
  pricing: {
    base: 800,
    tax: 144,
    total: 944,
  },
  partner: {
    name: "Ramesh Kumar",
    vehicle: "DL-01-AB-1234",
    phone: "9999988888",
  },
  timeline: [
    { label: "Shipment Created", time: "10:30 AM" },
    { label: "Approved by Admin", time: "11:00 AM" },
    { label: "Picked Up", time: "02:15 PM" },
    { label: "In Transit", time: "Live" },
  ],
};

/* ---------------- STATUS BADGE ---------------- */
const StatusBadge = ({ status }) => {
  const map = {
    "In Transit": "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest ${map[status]}`}
    >
      {status}
    </span>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */
const ShipmentDetails = () => {
  return (
    <section className="min-h-screen bg-gray-50 p-10 font-sans text-gray-900">
      {/* HEADER */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black italic uppercase">
            Shipment <span className="text-red-600">Details</span>
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Tracking ID: <span className="font-bold">{shipment.id}</span>
          </p>
        </div>

        <StatusBadge status={shipment.status} />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">
          <InfoCard title="Sender Information" icon={User}>
            <InfoRow label="Name" value={shipment.sender.name} />
            <InfoRow label="Phone" value={shipment.sender.phone} />
            <InfoRow label="Email" value={shipment.sender.email} />
            <InfoRow label="Address" value={shipment.sender.address} />
          </InfoCard>

          <InfoCard title="Receiver Information" icon={MapPin}>
            <InfoRow label="Name" value={shipment.receiver.name} />
            <InfoRow label="Phone" value={shipment.receiver.phone} />
            <InfoRow label="Email" value={shipment.receiver.email} />
            <InfoRow label="Address" value={shipment.receiver.address} />
          </InfoCard>

          <InfoCard title="Package Details" icon={Package}>
            <InfoRow label="Weight" value={shipment.package.weight} />
            <InfoRow label="Description" value={shipment.package.description} />
            <InfoRow label="Method" value={shipment.package.method} />
          </InfoCard>

          <InfoCard title="Shipment Timeline" icon={Clock}>
            <div className="space-y-4">
              {shipment.timeline.map((t, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle className="text-green-600 mt-1" size={16} />
                  <div>
                    <p className="font-bold text-sm">{t.label}</p>
                    <p className="text-xs text-gray-500">{t.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-8">
          <InfoCard title="Delivery Partner" icon={Truck}>
            <InfoRow label="Name" value={shipment.partner.name} />
            <InfoRow label="Vehicle" value={shipment.partner.vehicle} />
            <InfoRow label="Phone" value={shipment.partner.phone} />

            <button className="mt-5 w-full bg-blue-600 text-white py-3 rounded-xl font-black uppercase text-xs hover:bg-blue-700 transition">
              Re-Assign Partner
            </button>
          </InfoCard>

          <InfoCard title="Pricing Summary" icon={IndianRupee}>
            <InfoRow label="Base Price" value={`₹${shipment.pricing.base}`} />
            <InfoRow label="Tax" value={`₹${shipment.pricing.tax}`} />
            <div className="flex justify-between text-lg font-black mt-3 pt-3 border-t">
              <span>Total</span>
              <span className="text-green-600">₹{shipment.pricing.total}</span>
            </div>
          </InfoCard>

          {/* ACTIONS */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <button className="w-full bg-red-600 text-white py-4 rounded-xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-red-700 transition">
              <XCircle size={16} /> Cancel Shipment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------- REUSABLE COMPONENTS ---------------- */

const InfoCard = ({ title, icon: Icon, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
  >
    <div className="flex items-center gap-3 mb-6">
      <Icon className="text-red-600" size={22} />
      <h3 className="text-lg font-black italic uppercase">{title}</h3>
    </div>
    <div className="space-y-3">{children}</div>
  </motion.div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-bold text-gray-900">{value}</span>
  </div>
);

export default ShipmentDetails;
