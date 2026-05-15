'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageCircle } from 'react-icons/fi';

interface FloatingWhatsAppProps {
  lang: 'en' | 'ar';
}

export default function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  return (
    <motion.a
      href="https://wa.me/96550561428"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-30 no-print"
    >
      <div className="relative">
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-green-500 opacity-75"
          animate={{ scale: [1, 1.3], opacity: [0.75, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Button */}
        <div className="relative w-14 h-14 md:w-16 md:h-16 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-white hover:bg-green-600 transition-colors">
          <FiMessageCircle className="w-6 h-6 md:w-8 md:h-8" />
        </div>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileHover={{ opacity: 1, x: -140 }}
          className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-semibold"
        >
          WhatsApp Now
        </motion.div>
      </div>
    </motion.a>
  );
}
