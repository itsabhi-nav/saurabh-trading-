"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, MessageCircle } from "lucide-react";

const socials = [
  { icon: Instagram, name: "Instagram", color: "bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-500", followers: "10K+" },
  { icon: Facebook, name: "Facebook", color: "bg-blue-600", followers: "5K+" },
  { icon: Twitter, name: "Twitter", color: "bg-sky-500", followers: "2K+" },
  { icon: Youtube, name: "YouTube", color: "bg-red-600", followers: "1K+" },
  { icon: Linkedin, name: "LinkedIn", color: "bg-blue-700", followers: "500+" },
  { icon: MessageCircle, name: "WhatsApp", color: "bg-green-500", followers: "Active" },
];

export function SocialHub() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Connect With Us</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {socials.map((social, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-full ${social.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <social.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white mb-1">{social.name}</h3>
              <p className="text-xs text-gray-400">{social.followers} Followers</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
