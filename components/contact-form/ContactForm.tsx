"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    alert("Message sent successfully!");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Name</label>
          <Input placeholder="Your Name" className="bg-white/5 border-white/10 text-white focus:border-neon-blue" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Email</label>
          <Input type="email" placeholder="your@email.com" className="bg-white/5 border-white/10 text-white focus:border-neon-blue" required />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Phone</label>
        <Input type="tel" placeholder="+91 98765 43210" className="bg-white/5 border-white/10 text-white focus:border-neon-blue" required />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Message</label>
        <Textarea placeholder="How can we help you?" className="bg-white/5 border-white/10 text-white focus:border-neon-blue min-h-[150px]" required />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-6 rounded-xl hover:opacity-90 transition-opacity"
      >
        {isSubmitting ? "Sending..." : (
          <span className="flex items-center gap-2">
            Send Message <Send className="w-4 h-4" />
          </span>
        )}
      </Button>
    </motion.form>
  );
}
