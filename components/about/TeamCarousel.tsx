"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const team = [
  { name: "Saurabh Kumar", role: "Founder & CEO", image: "bg-blue-500" },
  { name: "Amit Verma", role: "Operations Head", image: "bg-purple-500" },
  { name: "Priya Singh", role: "Sales Director", image: "bg-pink-500" },
  { name: "Rahul Sharma", role: "Logistics Manager", image: "bg-green-500" },
  { name: "Neha Gupta", role: "Customer Success", image: "bg-yellow-500" },
];

export function TeamCarousel() {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-center">Meet Our Team</h2>
      </div>

      <motion.div ref={carousel} className="cursor-grab overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-8 px-4 md:px-20"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="min-w-[300px] h-[400px] glass-card rounded-3xl p-4 flex flex-col justify-end relative overflow-hidden group"
            >
              <div className={`absolute inset-0 ${member.image} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="relative z-10 p-4">
                <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                <p className="text-neon-blue">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
