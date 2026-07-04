"use client";

import { motion } from "framer-motion";
import { User, ShieldCheck, Mail } from "lucide-react";

const users = [
  { id: 1, name: "Admin User", email: "admin@logistics.ai", role: "Admin", status: "Active" },
  { id: 2, name: "Dispatcher One", email: "dispatch1@logistics.ai", role: "Dispatcher", status: "Active" },
  { id: 3, name: "Dispatcher Two", email: "dispatch2@logistics.ai", role: "Dispatcher", status: "Offline" },
  { id: 4, name: "System Bot", email: "bot@logistics.ai", role: "System", status: "Active" },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage system administrators and dispatchers.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition">
          + Add User
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-white/5 border-b border-white/10 text-gray-400">
            <tr>
              <th className="px-6 py-4 font-medium">User Details</th>
              <th className="px-6 py-4 font-medium">Email Address</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={user.id} 
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-6 py-4 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg">
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-medium text-white">{user.name}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center w-fit space-x-1 ${user.role === 'Admin' ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 'bg-blue-500/20 text-blue-400 border border-blue-500/20'}`}>
                    <ShieldCheck className="w-3 h-3" />
                    <span>{user.role}</span>
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                    <span>{user.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary hover:text-white transition-colors font-medium">Edit</button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
