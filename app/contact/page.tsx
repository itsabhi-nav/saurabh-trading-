"use client";

import { motion } from "framer-motion";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { ContactForm } from "@/components/contact-form/ContactForm";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { SocialHub } from "@/components/contact/SocialHub";

export default function ContactPage() {
  return (
    <PageTransitionWrapper>
      <div className="pt-24 pb-20 min-h-screen bg-background">
        <section className="py-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Get in <span className="text-neon-green">Touch</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto px-4">
            We'd love to hear from you. Visit our store or send us a message.
          </p>
        </section>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <MapPin className="w-8 h-8 text-neon-blue mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Visit Us</h3>
                  <p className="text-gray-400">28/A Shivpuri Colony,<br />Japla, Jharkhand</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <Clock className="w-8 h-8 text-neon-purple mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Timings</h3>
                  <p className="text-gray-400">Mon - Fri<br />09.00 AM - 05.00 PM</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <Phone className="w-8 h-8 text-neon-green mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Call Us</h3>
                  <p className="text-gray-400">+91 7632905199</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <Mail className="w-8 h-8 text-yellow-500 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Email Us</h3>
                  <p className="text-gray-400">contact@saurabhtrading.com</p>
                </motion.div>
              </div>

              {/* Map Embed */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="h-80 rounded-2xl overflow-hidden border border-white/10"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.667295797824!2d85.3095623150098!3d23.34409998479361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7dd%3A0xdc09d49d6899f43e!2sRanchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1645523456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="glass-card p-8 rounded-3xl h-fit">
              <h2 className="text-2xl font-bold mb-6 text-white">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>

        <SocialHub />
      </div>
    </PageTransitionWrapper>
  );
}
