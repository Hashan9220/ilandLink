import React, { useState, useCallback } from 'react';
import { Truck, Navigation, AlertTriangle } from 'lucide-react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { User } from '../types';

// Map container style
const containerStyle = {
  width: '100%',
  height: '100%'
};

// Map center (San Francisco example based on your original code)
const center = {
  lat: 37.77,
  lng: -122.42
};

const LogisticsTracker: React.FC<{ user: User }> = ({ user }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "AIzaSyDYCOjQ_nSf3UsXobjfpCpviz6COcFE_Pk" // Use env variables in production!
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Fleet & Logistics</h2>
          <p className="text-slate-500">Real-time GPS tracking and route optimization.</p>
        </div>
        <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold flex items-center space-x-2 shadow-lg hover:bg-slate-800 transition-colors">
          <Navigation className="w-4 h-4" />
          <span>Optimize Routes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
        {/* Active Fleet List (Left Sidebar) */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Active Deliveries</h3>
            <span className="text-xs font-bold text-slate-500">42 Online</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {[
              { id: 'TRK-902', driver: 'Marco Silva', status: 'En Route', orders: 12, delay: false },
              { id: 'TRK-441', driver: 'Lena Deng', status: 'Loading', orders: 8, delay: true },
              { id: 'TRK-122', driver: 'Robert Fox', status: 'Delivered', orders: 15, delay: false },
            ].map((fleet) => (
              <div key={fleet.id} className="p-4 rounded-2xl border border-slate-100 hover:border-blue-300 transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{fleet.id}</p>
                      <p className="text-xs text-slate-500">{fleet.driver}</p>
                    </div>
                  </div>
                  {fleet.delay && <AlertTriangle className="w-4 h-4 text-red-500" />}
                </div>
                <div className="flex items-center justify-between text-xs mt-4">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${fleet.status === 'En Route' ? 'bg-blue-500' : fleet.status === 'Loading' ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                    <span className="font-bold text-slate-700">{fleet.status}</span>
                  </div>
                  <span className="text-slate-500 font-medium">{fleet.orders} Orders</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Map Section */}
        <div className="lg:col-span-2 bg-slate-200 rounded-2xl relative overflow-hidden shadow-inner border border-slate-200">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={12}
              onLoad={onLoad}
              onUnmount={onUnmount}
              options={{
                disableDefaultUI: true, // Keeps the map clean for your custom UI
                styles: mapStyle // Optional: applies a clean "Silver" look
              }}
            >
              {/* Example Markers for Trucks */}
              <Marker position={{ lat: 37.78, lng: -122.43 }} label="TRK-902" />
              <Marker position={{ lat: 37.75, lng: -122.40 }} label="TRK-122" />
            </GoogleMap>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500">Loading Map...</div>
          )}

          {/* Overlay Info (Keep your existing floating UI) */}
          <div className="absolute top-6 right-6 w-72 bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white shadow-2xl pointer-events-auto">
            <h4 className="font-black text-slate-900 mb-4">Route Optimization</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Efficiency</span>
                <span className="font-bold text-emerald-600">92%</span>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-colors">
                View Heatmap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Optional: Minimalist Map Style to match your Slate theme
const mapStyle = [
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#e9e9e9" }, { "lightness": 17 }] },
  { "featureType": "landscape", "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }, { "lightness": 20 }] },
  { "featureType": "road.highway", "elementType": "geometry.fill", "stylers": [{ "color": "#ffffff" }, { "lightness": 17 }] }
];

export default LogisticsTracker;