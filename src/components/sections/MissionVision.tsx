'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiEye } from 'react-icons/fi';

interface MissionVisionProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function MissionVision({ lang, t }: MissionVisionProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  const cards = [
    {
      icon: FiTarget,
      title: t.mission.title,
      description: t.mission.description,
      color: 'from-brand-primary to-brand-accent',
    },
    {
      icon: FiEye,
      title: t.vision.title,
      description: t.vision.description,
      color: 'from-brand-accent to-brand-primary',
    },
  ];

  return (
    <section className="section-padding bg-brand-light-gray">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,82,204,0.15)' }}
                className="bg-white rounded-xl p-8 shadow-lg overflow-hidden group cursor-pointer"
              >
                {/* Animated gradient background */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${card.color} opacity-10 rounded-full group-hover:opacity-20 transition-opacity duration-300`} />

                <motion.div
                  className="relative z-10"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Icon className={`w-12 h-12 mb-6 text-transparent bg-gradient-to-r ${card.color} bg-clip-text`} />
                  <h3 className="text-2xl font-bold text-brand-primary mb-4">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{card.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
