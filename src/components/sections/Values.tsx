'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

interface ValuesProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Values({ lang, t }: ValuesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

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
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.values.title}</h2>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full" />
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {t.values.items.map((value: any, i: number) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(0,82,204,0.2)',
              }}
              className="bg-gradient-to-br from-brand-light-gray to-white rounded-lg p-6 text-center cursor-pointer group overflow-hidden"
            >
              {/* Animated gear icon */}
              <motion.div
                className="w-16 h-16 mx-auto mb-4 bg-gradient-brand rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:shadow-xl transition-shadow"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                ⚙️
              </motion.div>

              <h3 className="text-lg font-bold text-brand-primary mb-2">{value.title}</h3>
              <p className="text-sm text-gray-600">{value.desc}</p>

              {/* Animated bottom line */}
              <motion.div
                className="mt-4 w-0 h-1 bg-brand-accent mx-auto group-hover:w-full transition-all duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
