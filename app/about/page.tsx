"use client";

import { motion } from "framer-motion";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { CheckCircle2, Target, Eye } from "lucide-react";
import { AnimatedStats } from "@/components/ui/animated-stats";
import { Timeline } from "@/components/about/Timeline";
import { TeamCarousel } from "@/components/about/TeamCarousel";

export default function AboutPage() {
  return (
    <PageTransitionWrapper>
      <div className="pt-24 pb-20 min-h-screen bg-background">
        {/* Hero Banner */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-neon-blue/5" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              About <span className="text-neon-blue">Saurabh Trading</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-400 max-w-2xl mx-auto"
            >
              Your Ultimate Electronics Destination in Jharkhand.
            </motion.p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Saurabh Trading is Jharkhand's premier electronics wholesaler and retailer. We are dedicated to providing top-quality electronic goods at unbeatable wholesale rates. With discounts of 30–40% on major brands, we serve both individual customers and businesses across the state.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our commitment to quality and customer satisfaction has made us a trusted name in the industry. We offer hassle-free delivery, pay-on-delivery options, and a vast selection of products from leading global brands.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-80 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 rounded-2xl border border-white/10 flex items-center justify-center"
            >
              <span className="text-gray-500">Office Image Placeholder</span>
            </motion.div>
          </div>

          <AnimatedStats />
          
          <Timeline />
          <TeamCarousel />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <motion.div
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl"
            >
              <Target className="w-12 h-12 text-neon-blue mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400">
                To make premium electronics accessible to everyone in Jharkhand at wholesale prices, ensuring quality, trust, and exceptional service in every transaction.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl"
            >
              <Eye className="w-12 h-12 text-neon-purple mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-400">
                To become the most trusted and preferred electronics partner for every household and business in the region, known for our integrity and unbeatable value.
              </p>
            </motion.div>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Unbeatable Wholesale Rates",
                "30-40% Discounts",
                "Hassle-free Delivery",
                "Pay on Delivery",
                "Top Global Brands",
                "Vast Selection",
                "Genuine Products",
                "Expert Support"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-neon-green shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
