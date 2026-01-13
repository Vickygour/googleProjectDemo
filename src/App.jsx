import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// import AdminLogin from './Component/admin/Login';
// import AdminLayout from './Component/admin/Layout/AdminLayout';
// import Dashboard from './Component/admin/pages/Dashboard';
// import Shipments from './Component/admin/pages/Shipments';
// import DeliveryPartners from './Component/admin/pages/DeliveryPartners';
// import Customers from './Component/admin/pages/Customers';
// import ProtectedRoute from './components/ProtectedRoute';
import Login from './Component/Login';
import AdminDashboard from './Component/AdminDashboard';
import AdminLayout from './Component/AdminLayout';
import AllShipment from './Component/AllShipment';
import DeliveryPartners from './Component/DeliveryPartnerApprovel';
import Customers from './Component/Customers';
import ProtectedRoute from './Component/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={< Login/>} />

        {/* Protected Admin Routes with Layout */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="shipments" element={<AdminLayout/>} />
          <Route path="AllShipment" element={<AllShipment />} />
          <Route path="delivery-partners" element={<DeliveryPartners />} />
          <Route path="customers" element={<Customers />} />
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;
