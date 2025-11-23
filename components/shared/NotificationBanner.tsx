"use client";

import { motion } from "framer-motion";
import { Bell } from "lucide-react";

export function NotificationBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 backdrop-blur-md border-b border-white/10 overflow-hidden">
      <div className="container mx-auto px-4 py-2 flex items-center justify-center">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: "-100%" }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="whitespace-nowrap flex items-center gap-4 text-sm font-medium text-white"
        >
          <span className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-neon-blue" />
            Jharkhand-Wide Delivery: Serving Every Corner of the State.
          </span>
          <span className="text-gray-500">|</span>
          <span className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-neon-purple" />
            Wholesale Discounts: 30–40% Off on Bulk Orders.
          </span>
          <span className="text-gray-500">|</span>
          <span className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-neon-green" />
            New Arrivals: Latest Smartphones & Laptops Available Now.
          </span>
        </motion.div>
      </div>
    </div>
  );
}
