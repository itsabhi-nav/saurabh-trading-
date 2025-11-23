"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function SpecialOffer() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 backdrop-blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-16 text-center overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.05] bg-[size:40px_40px]" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-neon-green/20 text-neon-green text-sm font-bold mb-6">
              LIMITED TIME OFFER
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              SAVE 10% ON YOUR FIRST ORDER
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Unlock incredible savings with your first purchase at Saurabh Trading. Use code <span className="text-neon-blue font-bold">WELCOME10</span> at checkout.
            </p>
            <Button size="lg" className="bg-white text-black hover:bg-neon-blue hover:text-white rounded-full px-8 text-lg h-14 transition-colors">
              Claim Offer <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
