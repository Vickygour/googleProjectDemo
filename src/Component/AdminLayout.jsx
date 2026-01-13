import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Package, Users, IndianRupee, User } from "lucide-react";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-72 bg-white border-r border-gray-200 px-6 py-8 relative">
        {/* LOGO */}
        <div className="mb-12">
          <h2 className="text-2xl font-black italic tracking-tight">
            LOCALMATE <span className="text-red-600">ADMIN</span>
          </h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
            Logistics Control Panel
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-2">
          <SidebarLink
            to="/admin/dashboard"
            icon={LayoutDashboard}
            label="Dashboard"
            end
          />

          <SidebarLink
            to="/admin/AllShipment"
            icon={Package}
            label="Shipments"
          />

          <SidebarLink
            to="/admin/delivery-partners"
            icon={Users}
            label="Delivery Partners"
          />

          <SidebarLink to="/admin/customers" icon={User} label="Customers" />
        </nav>

        {/* FOOTER STATUS */}
        <div className="absolute bottom-6 left-6 right-6 text-[10px] text-gray-500 border-t border-gray-200 pt-4 uppercase tracking-widest">
          System Status:{' '}
          <span className="text-green-600 font-bold">Online</span>
        </div>
      </aside>

      {/* ================= PAGE CONTENT ================= */}
      <main className="flex-1 bg-gray-50 overflow-y-auto p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

/* ================= SIDEBAR LINK ================= */

const SidebarLink = ({ to, icon: Icon, label, end }) => {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center gap-4 px-5 py-4 rounded-xl transition-all font-bold
        ${
          isActive
            ? "bg-red-600 text-white shadow-md"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        }`
      }
    >
      <div
        className={`p-2 rounded-lg transition-all ${"group-hover:bg-red-600/10"}`}
      >
        <Icon size={18} />
      </div>

      <span className="uppercase tracking-widest text-[11px]">{label}</span>
    </NavLink>
  );
};
