'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

interface AboutProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function About({ lang, t }: AboutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-brand rounded-lg overflow-hidden aspect-square flex items-center justify-center text-6xl shadow-xl">
              🏢
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-accent rounded-lg opacity-20 blur-xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-brand-primary mb-6"
            >
              {t.about.title}
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-lg mb-8"
            >
              {t.about.description}
            </motion.p>

            {/* Highlights */}
            <motion.div
              variants={containerVariants}
              className="space-y-4"
            >
              {t.about.highlights.map((highlight: string, i: number) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 mt-1">
                    <FiCheckCircle className="w-6 h-6 text-brand-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-gray-700 font-semibold">{highlight}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
