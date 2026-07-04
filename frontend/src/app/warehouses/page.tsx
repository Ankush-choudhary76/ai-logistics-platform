"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Warehouse, PackageSearch } from "lucide-react";
import { api } from "@/lib/api";

interface WarehouseData {
  id: number;
  name: string;
  lat: number;
  lng: number;
}

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState<WarehouseData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const fetchWarehouses = async () => {
    try {
      const res = await api.get('/warehouses');
      setWarehouses(res.data);
    } catch (error) {
      console.error("Error fetching warehouses:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Warehouse Network</h1>
          <p className="text-muted-foreground mt-1">Manage hubs and track inventory capacity.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition">
          + Add Warehouse
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center py-8 text-muted-foreground">Loading warehouses...</div>
        ) : warehouses.map((wh, index) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            key={wh.id} 
            className="glass-card p-6 rounded-2xl border border-white/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                <Warehouse className="w-6 h-6" />
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400`}>
                Operational
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{wh.name}</h3>
            <p className="text-muted-foreground text-sm flex items-center mt-1">
              Lat: {wh.lat.toFixed(4)}, Lng: {wh.lng.toFixed(4)}
            </p>
            
            <div className="mt-6 space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Storage Capacity</span>
                  <span className="text-white font-medium">80%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className={`h-2 rounded-full bg-primary`} style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
