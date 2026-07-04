"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// Dynamically import the map component since it requires window object (Leaflet)
const LiveMap = dynamic(
  () => import("@/components/map/LiveMap"),
  { 
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center glass-card rounded-2xl">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">Loading Map Engine...</span>
      </div>
    )
  }
);

export default function MapPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-6rem)]">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight">Live Fleet Map</h1>
        <p className="text-muted-foreground mt-1">Real-time visualization of your AI-optimized delivery routes.</p>
      </div>
      
      <div className="flex-1 relative">
        <LiveMap />
        
        {/* Floating Controls Overlay */}
        <div className="absolute top-4 right-4 z-10 glass-card p-4 rounded-xl space-y-3 w-64 shadow-2xl border-white/10">
          <h3 className="font-semibold text-white">Map Filters</h3>
          <label className="flex items-center space-x-3 text-sm text-gray-300">
            <input type="checkbox" defaultChecked className="form-checkbox bg-transparent rounded border-white/20 text-primary focus:ring-primary/50" />
            <span>Show Warehouses</span>
          </label>
          <label className="flex items-center space-x-3 text-sm text-gray-300">
            <input type="checkbox" defaultChecked className="form-checkbox bg-transparent rounded border-white/20 text-primary focus:ring-primary/50" />
            <span>Show Active Drivers</span>
          </label>
          <label className="flex items-center space-x-3 text-sm text-gray-300">
            <input type="checkbox" defaultChecked className="form-checkbox bg-transparent rounded border-white/20 text-primary focus:ring-primary/50" />
            <span>Show Optimized Routes</span>
          </label>
          
          <button className="w-full mt-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 rounded-lg py-2 text-sm font-medium transition-colors">
            Recalculate Routes
          </button>
        </div>
      </div>
    </div>
  );
}
