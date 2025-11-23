"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  title: string;
  price: string;
  category: string;
  image?: string;
}

export function ProductCard({ title, price, category }: ProductCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative h-96 w-full rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-6 flex flex-col justify-between group cursor-pointer"
    >
      <div
        style={{ transform: "translateZ(75px)" }}
        className="absolute inset-4 rounded-xl bg-black/20 blur-xl group-hover:bg-neon-blue/20 transition-colors duration-500"
      />
      
      <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white mb-4">
          {category}
        </span>
        <div className="w-full h-40 bg-gradient-to-tr from-gray-800 to-gray-700 rounded-lg mb-4 flex items-center justify-center">
          <span className="text-gray-500 text-sm">Product Image</span>
        </div>
      </div>

      <div style={{ transform: "translateZ(25px)" }} className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-neon-blue">{price}</span>
          <Button size="icon" className="rounded-full bg-white text-black hover:bg-neon-blue hover:text-white transition-colors">
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
