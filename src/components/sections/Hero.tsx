'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPhone, FiMessageCircle } from 'react-icons/fi';

interface HeroProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Hero({ lang, t }: HeroProps) {
  const isRTL = lang === 'ar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-light-gray to-white pt-20">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 right-10 w-72 h-72 bg-brand-primary rounded-full opacity-10 blur-3xl"
        animate={{ x: [0, 30, -30, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-96 h-96 bg-brand-accent rounded-full opacity-5 blur-3xl"
        animate={{ x: [0, -30, 30, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Animated Gear Icon */}
          <motion.div
            className="mb-8 flex justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-20 h-20 bg-gradient-brand rounded-full flex items-center justify-center text-4xl shadow-lg">
              ⚙️
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-brand-primary mb-4"
          >
            {t.hero.title}
          </motion.h1>

          {/* Tagline */}
          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-4xl font-bold text-brand-accent mb-6"
          >
            {t.hero.tagline}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 py-8 bg-white rounded-lg shadow-lg"
          >
            {[
              { label: t.hero.stats.technicians, value: '18+' },
              { label: t.hero.stats.assistants, value: '20+' },
              { label: t.hero.stats.contracts, value: '✓' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <motion.div
                  className="text-3xl font-bold text-brand-primary mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-sm text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <a
              href="#contact"
              className="btn btn-primary flex items-center justify-center gap-2"
            >
              {t.hero.cta1}
              <FiArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/96550561428"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent flex items-center justify-center gap-2"
            >
              <FiMessageCircle className="w-4 h-4" />
              {t.hero.cta2}
            </a>
            <a
              href="#services"
              className="btn btn-secondary flex items-center justify-center gap-2"
            >
              {t.hero.cta3}
              <FiArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-brand-primary rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-brand-primary rounded-full"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
