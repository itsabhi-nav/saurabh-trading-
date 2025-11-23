"use client";

import { motion } from "framer-motion";
import { Smartphone, Laptop, Tv, Speaker, Headphones } from "lucide-react";

const categories = [
  { icon: Smartphone, name: "Mobiles", color: "from-blue-500 to-cyan-500" },
  { icon: Laptop, name: "Laptops", color: "from-purple-500 to-pink-500" },
  { icon: Tv, name: "TVs", color: "from-orange-500 to-red-500" },
  { icon: Speaker, name: "Appliances", color: "from-green-500 to-emerald-500" },
  { icon: Headphones, name: "Accessories", color: "from-yellow-500 to-orange-500" },
];

export function CategoryGrid() {
  return (
    <section className="py-20 bg-black/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
          <p className="text-gray-400">Explore our wide range of products</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`} />
              <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center aspect-square border-white/5 hover:border-white/20">
                <cat.icon className="w-12 h-12 mb-4 text-white group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
