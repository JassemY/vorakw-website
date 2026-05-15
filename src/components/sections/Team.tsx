'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiPhone, FiMail } from 'react-icons/fi';

interface TeamProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Team({ lang, t }: TeamProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="team" className="section-padding bg-brand-light-gray">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.team.title}</h2>
          <p className="text-gray-600 text-lg">{t.team.description}</p>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {t.team.members.map((member: any, i: number) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="text-center group cursor-pointer"
            >
              {/* Avatar */}
              <motion.div
                className="w-32 h-32 mx-auto mb-6 bg-gradient-brand rounded-full flex items-center justify-center text-5xl shadow-lg group-hover:shadow-xl transition-all overflow-hidden"
                whileHover={{ scale: 1.05 }}
              >
                👤
              </motion.div>

              {/* Info */}
              <h3 className="text-xl font-bold text-brand-primary mb-2">{member.name}</h3>
              <p className="text-brand-accent font-semibold mb-3">{member.title}</p>
              <p className="text-gray-600 text-sm mb-6">{member.expertise}</p>

              {/* Social Links */}
              <motion.div
                className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 10 }}
                whileHover={{ y: 0 }}
              >
                <a
                  href="tel:+96550561428"
                  className="p-2 bg-brand-primary text-white rounded-lg hover:bg-brand-accent transition-colors"
                  aria-label="Call"
                >
                  <FiPhone className="w-5 h-5" />
                </a>
                <a
                  href="mailto:rafkuw23@gmail.com"
                  className="p-2 bg-brand-primary text-white rounded-lg hover:bg-brand-accent transition-colors"
                  aria-label="Email"
                >
                  <FiMail className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
