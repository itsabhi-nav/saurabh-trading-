"use client";

import { motion } from "framer-motion";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { Bell, Tag, Truck, Gift } from "lucide-react";

const notifications = [
  {
    icon: Truck,
    title: "Jharkhand-Wide Delivery",
    desc: "We are now serving every corner of the state with faster delivery times.",
    date: "2 hours ago",
    color: "text-neon-blue"
  },
  {
    icon: Tag,
    title: "Wholesale Discounts Active",
    desc: "Get flat 30-40% off on bulk orders for Samsung and Xiaomi mobiles.",
    date: "1 day ago",
    color: "text-neon-purple"
  },
  {
    icon: Gift,
    title: "New Arrival: iPhone 15",
    desc: "Stocks are now available. Order now to get early bird pricing.",
    date: "2 days ago",
    color: "text-neon-green"
  },
  {
    icon: Bell,
    title: "System Update",
    desc: "Our website has been upgraded for a smoother shopping experience.",
    date: "1 week ago",
    color: "text-yellow-500"
  },
];

export default function NotificationsPage() {
  return (
    <PageTransitionWrapper>
      <div className="pt-24 pb-20 min-h-screen bg-background">
        <section className="py-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Latest <span className="text-neon-blue">Updates</span>
          </motion.h1>
        </section>

        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-6">
            {notifications.map((notif, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-6 rounded-2xl flex gap-6 items-start"
              >
                <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0`}>
                  <notif.icon className={`w-6 h-6 ${notif.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">{notif.title}</h3>
                    <span className="text-xs text-gray-500">{notif.date}</span>
                  </div>
                  <p className="text-gray-400">{notif.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
