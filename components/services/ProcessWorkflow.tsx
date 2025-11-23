"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Package, Truck, Smile } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    desc: "Select your products and place bulk order via website or WhatsApp."
  },
  {
    icon: Package,
    title: "Processing",
    desc: "Our team verifies stock and packs your items securely."
  },
  {
    icon: Truck,
    title: "Dispatch",
    desc: "Order is shipped via our dedicated logistics network."
  },
  {
    icon: Smile,
    title: "Delivery",
    desc: "Receive products at your doorstep and pay on delivery."
  }
];

export function ProcessWorkflow() {
  return (
    <section className="py-20 bg-black/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">How It Works</h2>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-white/10 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-background border-4 border-neon-blue flex items-center justify-center mb-6 relative z-10">
                <step.icon className="w-10 h-10 text-neon-blue" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
