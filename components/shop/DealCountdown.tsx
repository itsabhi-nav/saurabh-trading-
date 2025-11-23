"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";

export function DealCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set target to midnight tonight
    const target = new Date();
    target.setHours(24, 0, 0, 0);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        // Reset for next day
        target.setDate(target.getDate() + 1);
      } else {
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border-y border-white/10 py-4 mb-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="flex items-center gap-2 text-neon-blue">
          <Timer className="w-6 h-6 animate-pulse" />
          <span className="font-bold uppercase tracking-wider">Deal of the Day Ends In:</span>
        </div>

        <div className="flex gap-4">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center">
              <motion.div
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-12 h-12 bg-black/50 rounded-lg border border-white/10 flex items-center justify-center text-xl font-bold text-white font-mono"
              >
                {value.toString().padStart(2, "0")}
              </motion.div>
              <span className="text-xs text-gray-500 uppercase mt-1">{unit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
