"use client";

import { motion } from "framer-motion";
import { Settings2, Bell, Shield, Key } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Platform Settings</h1>
        <p className="text-muted-foreground mt-1">Configure global platform configurations and API integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Settings Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left px-4 py-2.5 rounded-lg bg-primary/10 text-primary font-medium flex items-center space-x-2">
            <Settings2 className="w-4 h-4" />
            <span>General</span>
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white transition-colors flex items-center space-x-2">
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white transition-colors flex items-center space-x-2">
            <Key className="w-4 h-4" />
            <span>API Keys</span>
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white transition-colors flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Security</span>
          </button>
        </div>

        {/* Settings Content */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-3 space-y-6"
        >
          {/* General Preferences */}
          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">General Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
                <input type="text" defaultValue="AI Logistics" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Default Timezone</label>
                <select className="w-full bg-[#1e2235] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
                  <option>Asia/Kolkata (IST)</option>
                  <option>America/New_York (EST)</option>
                  <option>Europe/London (GMT)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Machine Learning Settings */}
          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Machine Learning Engine</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                <div>
                  <h3 className="font-medium text-white">Dynamic Routing (OR-Tools)</h3>
                  <p className="text-sm text-muted-foreground mt-1">Automatically re-route drivers based on traffic predictions.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                <div>
                  <h3 className="font-medium text-white">ETA Confidence Threshold</h3>
                  <p className="text-sm text-muted-foreground mt-1">Flag orders as delayed if ETA confidence drops below threshold.</p>
                </div>
                <select className="bg-[#1e2235] border border-white/10 rounded-lg px-3 py-1.5 text-white focus:outline-none">
                  <option>80%</option>
                  <option>85%</option>
                  <option>90%</option>
                  <option>95%</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition shadow-lg shadow-primary/25">
              Save Changes
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
