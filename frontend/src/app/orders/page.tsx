"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, Clock, ShieldAlert } from "lucide-react";
import { api } from "@/lib/api";

interface Order {
  id: number;
  customer_name: string;
  delivery_address: string;
  status: string;
  priority: number;
  predicted_eta: string | null;
  warehouse_id: number;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [optimizing, setOptimizing] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOptimize = async () => {
    setOptimizing(true);
    try {
      // In a full implementation we'd select specific orders/drivers/warehouses
      // For MVP, we'll grab pending orders for warehouse 1 and all available drivers
      const pendingOrders = orders.filter(o => o.status === 'pending' && o.warehouse_id === 1);
      
      if (pendingOrders.length === 0) {
        alert("No pending orders to optimize for Warehouse 1.");
        return;
      }

      const driverRes = await api.get('/drivers');
      const availableDrivers = driverRes.data.filter((d: any) => d.is_available).map((d: any) => d.id);
      
      if (availableDrivers.length === 0) {
        alert("No available drivers.");
        return;
      }

      await api.post('/routing/optimize', {
        warehouse_id: 1,
        driver_ids: availableDrivers,
        order_ids: pendingOrders.map(o => o.id)
      });
      
      // Refresh orders
      await fetchOrders();
      alert("Routes optimized and drivers assigned successfully!");
    } catch (error) {
      console.error("Error optimizing:", error);
      alert("Failed to optimize routes. See console.");
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Orders & Deliveries</h1>
          <p className="text-muted-foreground mt-1">Track customer orders and routing statuses.</p>
        </div>
        <button 
          onClick={handleOptimize}
          disabled={optimizing}
          className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition shadow-[0_0_15px_rgba(59,130,246,0.5)] disabled:opacity-50"
        >
          {optimizing ? "Optimizing..." : "Optimize Routes (OR-Tools)"}
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-white/5 border-b border-white/10 text-gray-400">
            <tr>
              <th className="px-6 py-4 font-medium">Order ID</th>
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-6 py-4 font-medium">Destination</th>
              <th className="px-6 py-4 font-medium">Priority</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Predicted ETA</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Loading orders...</td></tr>
            ) : orders.map((order, index) => (
              <motion.tr 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={order.id} 
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-6 py-4 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <Package className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-white">#{order.id}</span>
                </td>
                <td className="px-6 py-4 text-white">{order.customer_name}</td>
                <td className="px-6 py-4">{order.delivery_address}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-xs font-semibold ${order.priority > 1 ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-gray-500/20 text-gray-400'}`}>
                    {order.priority > 1 ? 'High' : 'Normal'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center w-fit space-x-1 ${
                    order.status === 'delivered' ? 'bg-green-500/20 text-green-400' : 
                    order.status === 'delayed' ? 'bg-red-500/20 text-red-400' :
                    order.status === 'assigned' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    <span className="capitalize">{order.status}</span>
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold flex items-center space-x-2">
                  {order.status === 'delayed' && <ShieldAlert className="w-4 h-4 text-red-400" />}
                  {order.status !== 'delayed' && order.status !== 'delivered' && <Clock className="w-4 h-4 text-blue-400" />}
                  <span className={order.status === 'delayed' ? 'text-red-400' : 'text-gray-300'}>
                    {order.predicted_eta ? new Date(order.predicted_eta).toLocaleTimeString() : "--"}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
