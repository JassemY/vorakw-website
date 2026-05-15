'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ClientsProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Clients({ lang, t }: ClientsProps) {
  const clients = [
    'Ministry of Education',
    'Kuwait Investment Authority',
    'Kuwait Municipality',
    'Department of Health',
    'National Bank',
    'Kuwait Airways',
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.clients.title}</h2>
          <p className="text-gray-600 text-lg">{t.clients.description}</p>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {clients.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex items-center justify-center p-6 bg-brand-light-gray rounded-lg hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="text-center">
                <div className="text-4xl mb-3 opacity-70 group-hover:opacity-100 transition-opacity">
                  🏛️
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-brand-primary transition-colors">
                  {client}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-brand-light-gray to-white rounded-lg shadow-lg"
        >
          <div className="flex justify-center items-center gap-4 flex-wrap">
            <span className="text-3xl">✓</span>
            <p className="text-lg font-semibold text-brand-primary">
              Trusted by Kuwait's Leading Institutions
            </p>
            <span className="text-3xl">✓</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
