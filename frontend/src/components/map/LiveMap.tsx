"use client";

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { api } from "@/lib/api";

// Fix for default marker icon in react-leaflet
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const warehouseIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2798/2798007.png', 
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

const truckIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2554/2554978.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

const deliveryIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', // pin icon
  iconSize: [24, 24],
  iconAnchor: [12, 24]
});

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

export default function LiveMap() {
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [whRes, drvRes, ordRes] = await Promise.all([
          api.get('/warehouses'),
          api.get('/drivers'),
          api.get('/orders')
        ]);
        setWarehouses(whRes.data);
        setDrivers(drvRes.data);
        setOrders(ordRes.data);
      } catch (error) {
        console.error("Error fetching map data:", error);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  // Compute routes: for each driver with assigned orders, draw a line from their location to their orders
  const routes = drivers.map((driver, idx) => {
    const driverOrders = orders.filter(o => o.driver_id === driver.id && o.status !== 'delivered');
    if (driverOrders.length === 0) return null;
    
    const positions = [
      [driver.current_lat, driver.current_lng],
      ...driverOrders.map(o => [o.delivery_lat, o.delivery_lng])
    ];

    return {
      driverId: driver.id,
      color: COLORS[idx % COLORS.length],
      positions
    };
  }).filter(Boolean);

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-0">
      <MapContainer 
        center={[19.0950, 72.8750]} 
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {warehouses.map(wh => (
          <Marker key={`wh-${wh.id}`} position={[wh.lat, wh.lng]} icon={warehouseIcon}>
            <Popup>
              <div className="font-semibold text-black">{wh.name}</div>
              <div className="text-sm text-gray-600">Status: Active</div>
            </Popup>
          </Marker>
        ))}
        
        {drivers.map(driver => (
          <Marker key={`drv-${driver.id}`} position={[driver.current_lat, driver.current_lng]} icon={truckIcon}>
            <Popup>
              <div className="font-semibold text-black">Driver #{driver.id}</div>
              <div className="text-sm text-gray-600">Type: {driver.vehicle_type}</div>
              <div className="text-sm text-green-600">Status: {driver.is_available ? 'Available' : 'Busy'}</div>
            </Popup>
          </Marker>
        ))}

        {orders.filter(o => o.status !== 'delivered').map(order => (
          <Marker key={`ord-${order.id}`} position={[order.delivery_lat, order.delivery_lng]} icon={deliveryIcon}>
            <Popup>
              <div className="font-semibold text-black">Order #{order.id}</div>
              <div className="text-sm text-gray-600">Status: {order.status}</div>
              <div className="text-sm text-gray-600">Priority: {order.priority}</div>
            </Popup>
          </Marker>
        ))}

        {routes.map((route: any, i) => (
          <Polyline 
            key={`route-${i}`}
            positions={route.positions} 
            color={route.color} 
            weight={4} 
            opacity={0.8}
            dashArray="10, 10"
          />
        ))}
      </MapContainer>
    </div>
  );
}
