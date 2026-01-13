// src/Component/delivery/OpenStreetMap.jsx
import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Truck, MapPin, Package, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const MapDemo = () => {
  const navigate = useNavigate();
  const [isTracking, setIsTracking] = useState(false);
  const [position, setPosition] = useState([28.6139, 77.209]); // Delhi
  const [truckPos, setTruckPos] = useState([28.6139, 77.209]);

  // Demo locations (Delhi areas)
  const pickup = [28.6315, 77.219]; // Connaught Place
  const dropoff = [28.6759, 77.1137]; // Yamuna Vihar

  // Start demo tracking
  const startTracking = () => {
    setIsTracking(true);
    let step = 0;
    const interval = setInterval(() => {
      step += 0.001;
      const newLat = pickup[0] + step * (dropoff[0] - pickup[0]);
      const newLng = pickup[1] + step * (dropoff[1] - pickup[1]);
      setTruckPos([newLat, newLng]);

      if (step >= 1) {
        clearInterval(interval);
        setIsTracking(false);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-emerald-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <MapPin className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-black text-gray-900">
                  OpenStreetMap Live Tracking
                </h1>
              </div>
            </div>

            <button
              onClick={startTracking}
              disabled={isTracking}
              className={`px-12 py-4 rounded-3xl font-bold text-xl shadow-2xl flex items-center gap-3 transition-all ${
                isTracking
                  ? 'bg-orange-600 hover:bg-orange-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              } disabled:opacity-70`}
            >
              {isTracking ? (
                <Truck className="w-7 h-7 animate-spin" />
              ) : (
                <Play className="w-7 h-7" />
              )}
              {isTracking ? 'Tracking Live...' : 'Start Demo'}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* MAP - 2/3 */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-emerald-200">
              <MapContainer
                center={position}
                zoom={13}
                style={{ height: '500px', width: '100%', borderRadius: '24px' }}
                scrollWheelZoom={true}
              >
                {/* OPENSTREETMAP TILES - FREE */}
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* DRIVER LOCATION (GREEN TRUCK) */}
                <Marker position={truckPos}>
                  <Popup>
                    <div className="font-bold text-emerald-700">
                      🚚 YOU ARE HERE
                    </div>
                    <p className="text-sm text-gray-700">Live GPS Location</p>
                  </Popup>
                </Marker>

                {/* PICKUP LOCATION (ORANGE) */}
                <Marker position={pickup}>
                  <Popup>
                    <div className="font-bold text-orange-600">
                      📦 PICKUP POINT
                    </div>
                    <p>Rajesh Kumar - Connaught Place</p>
                  </Popup>
                </Marker>

                {/* DROPOFF LOCATION (RED) */}
                <Marker position={dropoff}>
                  <Popup>
                    <div className="font-bold text-red-600">📍 DROPOFF</div>
                    <p>Priya Sharma - Yamuna Vihar</p>
                  </Popup>
                </Marker>

                {/* ROUTE LINE */}
                {isTracking && (
                  <Polyline
                    positions={[pickup, truckPos, dropoff]}
                    color="green"
                    weight={5}
                  />
                )}
              </MapContainer>
            </div>

            {/* LEGEND */}
            <div className="grid grid-cols-3 gap-6 mt-6 p-6 bg-white rounded-3xl shadow-xl">
              <div className="flex flex-col items-center gap-2 p-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-emerald-800 text-sm">
                  Live Driver
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4">
                <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-orange-800 text-sm">
                  Pickup
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4">
                <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-red-800 text-sm">Dropoff</span>
              </div>
            </div>
          </div>

          {/* ORDER PANEL */}
          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-emerald-200 sticky top-8 h-fit">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Package className="w-10 h-10 text-orange-500" />
                Order #LM001
              </h3>

              <div className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl mb-6 border-2 border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-4 py-2 rounded-2xl font-bold text-lg ${
                      isTracking
                        ? 'bg-emerald-200 text-emerald-800'
                        : 'bg-orange-200 text-orange-800'
                    }`}
                  >
                    {isTracking ? 'IN TRANSIT' : 'PICKED UP'}
                  </span>
                  <span className="text-3xl font-black text-gray-900">
                    ₹450
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      📍 Pickup
                    </p>
                    <p className="font-bold text-lg">Rajesh Kumar</p>
                    <p className="text-emerald-700">Connaught Place, Delhi</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      📦 Dropoff
                    </p>
                    <p className="font-bold text-lg">Priya Sharma</p>
                    <p className="text-emerald-700">Yamuna Vihar, Delhi</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button className="p-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-bold shadow-xl hover:from-orange-600 hover:to-orange-700">
                  Pickup ✅
                </button>
                <button
                  className={`p-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 transition-all ${
                    isTracking
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {isTracking ? 'Delivered ✓' : 'Out for Delivery'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapDemo;
