"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export function EnquiryCTA() {
  return (
    <section className="py-10 bg-black border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Have questions?</h3>
            <p className="text-gray-400">Our team is here to help you 24/7</p>
          </div>
          <div className="flex gap-4">
            <Button size="lg" variant="outline" className="rounded-full border-white/20 hover:bg-white/10 gap-2">
              <Phone className="w-4 h-4" /> Call Us
            </Button>
            <Button size="lg" className="rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
