"use client";

import { useState } from "react";
import { Bell, Search, Menu, Package, Truck, Warehouse } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const mockSearchResults = [
  { id: 1, type: "order", title: "Order #ORD-991", subtitle: "John Doe • Bandra West", icon: Package, href: "/orders" },
  { id: 2, type: "driver", title: "Rahul Kumar", subtitle: "Van • Active", icon: Truck, href: "/drivers" },
  { id: 3, type: "warehouse", title: "Mumbai Central Hub", subtitle: "Operational • 80% Capacity", icon: Warehouse, href: "/warehouses" },
];

export default function Topbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const filteredResults = mockSearchResults.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="h-16 glass border-b border-white/10 sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex items-center">
        <button className="md:hidden mr-4 text-muted-foreground hover:text-white">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search orders, drivers..." 
            className="pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white w-80 transition-all placeholder:text-muted-foreground"
          />
          
          <AnimatePresence>
            {isFocused && searchQuery.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 mt-2 w-full glass-card rounded-xl border border-white/10 shadow-2xl overflow-hidden py-2"
              >
                {filteredResults.length > 0 ? (
                  filteredResults.map(result => (
                    <div 
                      key={result.id}
                      onClick={() => router.push(result.href)}
                      className="flex items-center px-4 py-2 hover:bg-white/5 cursor-pointer transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center mr-3">
                        <result.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{result.title}</p>
                        <p className="text-xs text-muted-foreground">{result.subtitle}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-muted-foreground text-center">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full"></span>
        </motion.button>
      </div>
    </header>
  );
}
