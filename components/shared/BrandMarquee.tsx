"use client";

import { motion } from "framer-motion";

const brands = [
  "Xiaomi", "Samsung", "Realme", "OnePlus", "Vivo", "Apple", "Oppo",
  "Xiaomi", "Samsung", "Realme", "OnePlus", "Vivo", "Apple", "Oppo",
];

export function BrandMarquee() {
  return (
    <section className="py-10 bg-black overflow-hidden border-y border-white/10">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="flex gap-16 items-center"
        >
          {brands.map((brand, index) => (
            <span
              key={index}
              className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 uppercase tracking-widest hover:from-neon-blue hover:to-neon-purple transition-all duration-300 cursor-default"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
