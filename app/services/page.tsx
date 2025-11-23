"use client";

import { motion } from "framer-motion";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { Truck, ShieldCheck, RotateCcw, Headset, CreditCard, Percent, MapPin, Package } from "lucide-react";
import { ProcessWorkflow } from "@/components/services/ProcessWorkflow";
import { FAQ } from "@/components/services/FAQ";

const services = [
  {
    icon: Percent,
    title: "Wholesale Electronics",
    desc: "Get the best market rates with 30-40% discount on bulk orders. Perfect for retailers and businesses.",
    color: "text-neon-blue"
  },
  {
    icon: Package,
    title: "Retail Electronics",
    desc: "Individual customers get access to premium products at near-wholesale prices.",
    color: "text-neon-purple"
  },
  {
    icon: CreditCard,
    title: "COD Delivery",
    desc: "Pay only when you receive your product. We offer secure Cash on Delivery options.",
    color: "text-neon-green"
  },
  {
    icon: Headset,
    title: "After-Sales Support",
    desc: "Our relationship doesn't end at sale. We provide dedicated support for all your queries.",
    color: "text-yellow-500"
  },
  {
    icon: Truck,
    title: "Appliance Delivery",
    desc: "Safe and secure delivery of heavy appliances like TVs, Fridges, and Washing Machines.",
    color: "text-red-500"
  },
  {
    icon: MapPin,
    title: "Statewide Logistics",
    desc: "Serving every corner of Jharkhand with our robust delivery network.",
    color: "text-cyan-500"
  },
];

export default function ServicesPage() {
  return (
    <PageTransitionWrapper>
      <div className="pt-24 pb-20 min-h-screen bg-background">
        <section className="py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our <span className="text-neon-purple">Services</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Comprehensive solutions for all your electronics needs.
          </p>
        </section>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-2xl group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`w-8 h-8 ${service.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <ProcessWorkflow />
        <FAQ />
      </div>
    </PageTransitionWrapper>
  );
}
