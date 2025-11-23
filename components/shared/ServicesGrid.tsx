"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, RotateCcw, Headset, CreditCard, Percent } from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Quality Products", desc: "100% Genuine Electronics" },
  { icon: Truck, title: "Free Shipping", desc: "On orders above ₹5000" },
  { icon: RotateCcw, title: "14-Day Return", desc: "Easy return policy" },
  { icon: Headset, title: "24/7 Support", desc: "Always here for you" },
  { icon: CreditCard, title: "Pay on Delivery", desc: "Secure cash on delivery" },
  { icon: Percent, title: "Wholesale Discount", desc: "30-40% off on bulk" },
];

export function ServicesGrid() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-gray-400">Experience the best service in Jharkhand</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-neon-blue/20 transition-colors">
                <service.icon className="w-8 h-8 text-neon-blue group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
