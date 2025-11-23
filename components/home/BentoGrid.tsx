"use client";

import { motion } from "framer-motion";
import { ArrowRight, Gamepad2, Monitor, Headphones, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";

const items = [
  {
    title: "Gaming Setup",
    desc: "Ultimate Performance",
    icon: Gamepad2,
    className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-purple-900/50 to-blue-900/50",
    image: "gaming-setup"
  },
  {
    title: "Smart Home",
    desc: "Connected Living",
    icon: Wifi,
    className: "md:col-span-1 md:row-span-1 bg-gradient-to-br from-emerald-900/50 to-teal-900/50",
    image: "smart-home"
  },
  {
    title: "Workstation",
    desc: "Productivity Boost",
    icon: Monitor,
    className: "md:col-span-1 md:row-span-1 bg-gradient-to-br from-orange-900/50 to-red-900/50",
    image: "workstation"
  },
  {
    title: "Audio Gear",
    desc: "Immersive Sound",
    icon: Headphones,
    className: "md:col-span-2 md:row-span-1 bg-gradient-to-br from-pink-900/50 to-rose-900/50",
    image: "audio"
  },
];

export function BentoGrid() {
  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Curated Collections</h2>
          <p className="text-gray-400">Handpicked setups for every lifestyle</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 0.98 }}
              className={`relative rounded-3xl p-8 overflow-hidden group cursor-pointer border border-white/10 ${item.className}`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 mb-4">{item.desc}</p>
                  <Button variant="ghost" className="text-white p-0 hover:bg-transparent hover:text-neon-blue group-hover:translate-x-2 transition-all">
                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
