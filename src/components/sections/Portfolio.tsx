'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface PortfolioProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Portfolio({ lang, t }: PortfolioProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const projects = [
    { title: 'Industrial Compressor Overhaul', category: 'Compressor', emoji: '⚙️' },
    { title: 'Government Building HVAC System', category: 'HVAC', emoji: '❄️' },
    { title: 'Hospital Chiller Maintenance', category: 'Chiller', emoji: '🧊' },
    { title: 'Commercial AC Installation', category: 'Installation', emoji: '🏢' },
    { title: 'Emergency Generator Repair', category: 'Generator', emoji: '⚡' },
    { title: 'Water Pump System Upgrade', category: 'Pump', emoji: '💧' },
  ];

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.portfolio.title}</h2>
          <p className="text-gray-600 text-lg">{t.portfolio.subtitle}</p>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              onHoverStart={() => setHoveredCard(i)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Placeholder */}
              <motion.div
                className="aspect-square bg-gradient-brand flex items-center justify-center text-7xl overflow-hidden"
                animate={hoveredCard === i ? { scale: 1.1 } : { scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {project.emoji}
              </motion.div>

              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={hoveredCard === i ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-6"
              >
                <h3 className="text-xl font-bold text-white mb-2 text-center">{project.title}</h3>
                <p className="text-sm text-gray-300 mb-4">{project.category}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-primary transition-colors"
                >
                  View Project
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
