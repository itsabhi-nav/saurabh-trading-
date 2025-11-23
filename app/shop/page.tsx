"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { ProductCard } from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { DealCountdown } from "@/components/shop/DealCountdown";

const products = [
  { title: "iPhone 15 Pro", price: "₹1,19,900", category: "Mobiles" },
  { title: "Samsung S24 Ultra", price: "₹1,29,999", category: "Mobiles" },
  { title: "MacBook Air M3", price: "₹1,14,900", category: "Laptops" },
  { title: "Sony WH-1000XM5", price: "₹24,990", category: "Audio" },
  { title: "iPad Air 5", price: "₹54,900", category: "Tablets" },
  { title: "OnePlus 12", price: "₹64,999", category: "Mobiles" },
  { title: "Dell XPS 13", price: "₹1,49,900", category: "Laptops" },
  { title: "Samsung 4K TV", price: "₹45,990", category: "TVs" },
];

const categories = ["All", "Mobiles", "Laptops", "Audio", "Tablets", "TVs"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <PageTransitionWrapper>
      <div className="pt-24 pb-20 min-h-screen bg-background">
        <section className="py-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Shop <span className="text-neon-blue">Premium</span>
          </motion.h1>
        </section>

        <DealCountdown />

        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full ${
                  activeCategory === cat 
                    ? "bg-neon-blue text-black hover:bg-neon-blue/90" 
                    : "border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex justify-center gap-2">
            {[1, 2, 3].map((page) => (
              <Button
                key={page}
                variant="outline"
                className={`w-10 h-10 rounded-full p-0 ${
                  page === 1 
                    ? "bg-neon-blue text-black border-neon-blue" 
                    : "border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                {page}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
