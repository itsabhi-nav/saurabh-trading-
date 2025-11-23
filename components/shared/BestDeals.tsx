"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";

const products = [
  { title: "iPhone 15 Pro", price: "₹1,19,900", category: "Mobiles" },
  { title: "Samsung S24 Ultra", price: "₹1,29,999", category: "Mobiles" },
  { title: "MacBook Air M3", price: "₹1,14,900", category: "Laptops" },
  { title: "Sony WH-1000XM5", price: "₹24,990", category: "Audio" },
];

export function BestDeals() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Best Deals</h2>
          <p className="text-gray-400">Grab the hottest electronics at unbeatable prices</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
