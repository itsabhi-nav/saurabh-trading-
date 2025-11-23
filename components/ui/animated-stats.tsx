"use client";

import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const springValue = useSpring(0, { duration: 3000 });
  const displayValue = useTransform(springValue, (current) => Math.round(current));
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  useEffect(() => {
    const unsubscribe = displayValue.on("change", (latest) => {
      setCurrentValue(latest);
    });
    return () => unsubscribe();
  }, [displayValue]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">
        {currentValue}+
      </div>
      <div className="text-gray-400 font-medium">{label}</div>
    </div>
  );
}

export function AnimatedStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/10 bg-white/5 backdrop-blur-sm rounded-3xl my-16">
      <Counter value={10} label="Years Experience" />
      <Counter value={5000} label="Happy Customers" />
      <Counter value={50} label="Partner Brands" />
      <Counter value={100} label="Products" />
    </div>
  );
}
