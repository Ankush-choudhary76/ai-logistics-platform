"use client";

import { motion } from "framer-motion";
import { Package, Truck, AlertTriangle, TrendingUp, Clock, Droplets } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

const data = [
  { name: 'Mon', orders: 400, revenue: 2400 },
  { name: 'Tue', orders: 300, revenue: 1398 },
  { name: 'Wed', orders: 200, revenue: 9800 },
  { name: 'Thu', orders: 278, revenue: 3908 },
  { name: 'Fri', orders: 189, revenue: 4800 },
  { name: 'Sat', orders: 239, revenue: 3800 },
  { name: 'Sun', orders: 349, revenue: 4300 },
];

export default function Dashboard() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Monitor your logistics network in real-time.</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <MetricCard title="Total Orders" value="1,248" icon={Package} trend="+12%" color="bg-blue-500/20 text-blue-400" />
        <MetricCard title="Active Deliveries" value="342" icon={Truck} trend="+5%" color="bg-green-500/20 text-green-400" />
        <MetricCard title="Delayed Deliveries" value="14" icon={AlertTriangle} trend="-2%" color="bg-red-500/20 text-red-400" />
        <MetricCard title="Avg ETA" value="32 min" icon={Clock} trend="-4 min" color="bg-purple-500/20 text-purple-400" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Revenue & Orders Trend</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e2235', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Fuel Consumption (Liters)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e2235', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                />
                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, trend, color }: any) {
  return (
    <motion.div variants={{ hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }} className="glass-card p-6 rounded-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-16 h-16" />
      </div>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-muted-foreground font-medium text-sm">{title}</h3>
      <div className="flex items-baseline mt-1">
        <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
        <span className="ml-2 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{trend}</span>
      </div>
    </motion.div>
  );
}
