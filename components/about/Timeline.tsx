"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    year: "2020",
    title: "The Beginning",
    desc: "Saurabh Trading was founded with a vision to revolutionize electronics wholesale in Jharkhand."
  },
  {
    year: "2021",
    title: "Rapid Expansion",
    desc: "Expanded our network to 10+ districts and partnered with major brands like Samsung and Xiaomi."
  },
  {
    year: "2022",
    title: "Digital Transformation",
    desc: "Launched our digital catalog and streamlined logistics for faster delivery."
  },
  {
    year: "2023",
    title: "Market Leader",
    desc: "Became the #1 electronics wholesaler in the region with over 5000+ happy retailers."
  },
  {
    year: "2024",
    title: "Future Ready",
    desc: "Introducing AI-driven inventory management and expanding to retail customers."
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Our Journey</h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-white/10 rounded-full" />
          <motion.div 
            style={{ height }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full origin-top"
          />

          <div className="space-y-24">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center justify-between ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="w-5/12" />
                
                <div className="w-2/12 flex justify-center relative">
                  <div className="w-4 h-4 rounded-full bg-neon-blue border-4 border-black z-10" />
                </div>

                <div className="w-5/12 glass-card p-6 rounded-2xl hover:border-neon-blue/50 transition-colors">
                  <span className="text-neon-blue font-bold text-xl mb-2 block">{item.year}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
