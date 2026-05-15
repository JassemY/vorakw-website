'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

interface ServicesProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Services({ lang, t }: ServicesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="section-padding bg-brand-light-gray">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.services.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t.services.description}</p>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {t.services.items.map((service: any, i: number) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(0,82,204,0.15)',
              }}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
            >
              {/* Animated background accent */}
              <motion.div
                className="absolute -top-10 -right-10 w-24 h-24 bg-brand-primary opacity-5 rounded-full group-hover:opacity-10 transition-opacity"
                animate={{ x: [0, 10, -10, 0], y: [0, 10, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              />

              <motion.div
                className="relative z-10"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-brand-primary mb-3">{service.title}</h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <motion.div
                  className="flex items-center gap-2 text-brand-accent font-semibold group-hover:gap-4 transition-all"
                  whileHover={{ x: 4 }}
                >
                  <span>Learn More</span>
                  <FiArrowRight className="w-4 h-4" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <a href="#contact" className="btn btn-primary inline-flex items-center gap-2">
            Request Service <FiArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
