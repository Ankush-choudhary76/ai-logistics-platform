"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, MapPin, CheckCircle, XCircle } from "lucide-react";
import { api } from "@/lib/api";

interface Driver {
  id: number;
  name: string;
  vehicle_type: string;
  capacity: number;
  is_available: boolean;
  current_lat: number;
  current_lng: number;
  rating: number;
}

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      // In a real app, we would have full_name joined from User table. 
      // For now, we mock the name if not present in driver model.
      const res = await api.get('/drivers');
      setDrivers(res.data);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Driver Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and assign fleet drivers.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition">
          + Add New Driver
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-white/5 border-b border-white/10 text-gray-400">
            <tr>
              <th className="px-6 py-4 font-medium">Driver ID</th>
              <th className="px-6 py-4 font-medium">Vehicle</th>
              <th className="px-6 py-4 font-medium">Capacity</th>
              <th className="px-6 py-4 font-medium">Location</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Rating</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Loading drivers...</td></tr>
            ) : drivers.map((driver, index) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={driver.id} 
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-6 py-4 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-white">Driver #{driver.id}</span>
                </td>
                <td className="px-6 py-4">{driver.vehicle_type}</td>
                <td className="px-6 py-4">{driver.capacity} kg</td>
                <td className="px-6 py-4 flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{driver.current_lat.toFixed(4)}, {driver.current_lng.toFixed(4)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center w-fit space-x-1 ${driver.is_available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {driver.is_available ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    <span>{driver.is_available ? 'Active' : 'Busy'}</span>
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold text-yellow-400">★ {driver.rating}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
