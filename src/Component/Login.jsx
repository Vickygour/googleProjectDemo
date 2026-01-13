import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API, { setAuthToken, setUser } from '../../src/Component/utils/api';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.email || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      setLoading(true);

      // ✅ Correct API call
      const response = await API.post('/auth/login', {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.success) {
        const { accessToken, refreshToken, user } = response.data.data;

        // Check if user is admin
        if (user.role !== 'admin') {
          toast.error('Access denied. Admin only.');
          setLoading(false);
          return;
        }

        // Save token and user data
        setAuthToken(accessToken);
        setUser(user);
        localStorage.setItem('refreshToken', refreshToken);

        toast.success(`Welcome back, ${user.name}!`);

        // Redirect to dashboard
        setTimeout(() => {
          navigate('/admin/dashboard');
        }, 1000);
      }
    } catch (error) {
      console.error('Login Error:', error);

      // Manual error handling if needed
      if (error.response) {
        const message = error.response.data?.message || 'Login failed';
        toast.error(message);
      } else {
        toast.error('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />

      {/* Decorative Text */}
      <div className="absolute top-10 right-10 text-[10rem] font-black text-white/5 italic select-none pointer-events-none uppercase leading-none">
        Admin
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col justify-center"
        >
          <div className="mb-8">
            <h1 className="text-6xl font-black italic uppercase text-white mb-4 leading-tight">
              LocalMate
              <br />
              <span className="text-red-600">Admin</span>
            </h1>
            <p className="text-gray-400 text-lg italic font-medium">
              Logistics Control Panel
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-600/20 rounded-2xl">
                <ShieldCheck className="text-red-500" size={24} />
              </div>
              <div>
                <h3 className="text-white font-black text-lg mb-1">
                  Secure Access
                </h3>
                <p className="text-gray-400 text-sm">
                  Protected admin portal with role-based authentication
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600/20 rounded-2xl">
                <TrendingUp className="text-blue-500" size={24} />
              </div>
              <div>
                <h3 className="text-white font-black text-lg mb-1">
                  Real-time Analytics
                </h3>
                <p className="text-gray-400 text-sm">
                  Monitor shipments, revenue, and delivery partners live
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-black text-white">12K+</p>
                <p className="text-xs text-gray-400 font-bold uppercase">
                  Shipments
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">312</p>
                <p className="text-xs text-gray-400 font-bold uppercase">
                  Active
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">98%</p>
                <p className="text-xs text-gray-400 font-bold uppercase">
                  Success
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center"
        >
          <div className="w-full max-w-md">
            <div className="bg-white rounded-[3rem] p-10 shadow-2xl">
              {/* Logo/Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                  </span>
                  <span className="text-red-600 text-xs font-black uppercase tracking-widest">
                    System Online
                  </span>
                </div>
                <h2 className="text-3xl font-black italic uppercase text-gray-900 mb-2">
                  Admin <span className="text-red-600">Login</span>
                </h2>
                <p className="text-gray-600 text-sm italic">
                  Enter your credentials to access control panel
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Mail size={20} />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="admin@localmate.com"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400"
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock size={20} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400"
                      disabled={loading}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-red-600 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-gray-700">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-sm font-black text-red-600 hover:text-red-700 uppercase"
                  >
                    Forgot?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 text-white py-4 rounded-2xl font-black uppercase italic text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={20} />
                      Access Control Panel
                    </>
                  )}
                </button>
              </form>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-center text-xs text-gray-500 font-bold">
                  Protected by{' '}
                  <span className="text-red-600 font-black">
                    LocalMate Security
                  </span>
                </p>
              </div>
            </div>

            {/* Demo Credentials (Remove in production) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl"
            >
              <p className="text-xs font-black uppercase text-yellow-800 mb-2">
                🔐 Demo Credentials
              </p>
              <div className="space-y-1 text-xs text-yellow-700 font-bold">
                <p>Email: admin@localmate.com</p>
                <p>Password: admin123</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
