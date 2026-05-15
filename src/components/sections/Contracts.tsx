'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

interface ContractsProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Contracts({ lang, t }: ContractsProps) {
  return (
    <section className="section-padding bg-brand-light-gray">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-brand-primary mb-6">{t.contracts.title}</h2>
            <p className="text-gray-600 text-lg mb-8">{t.contracts.description}</p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {t.contracts.benefits.map((benefit: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center text-white group-hover:bg-brand-accent transition-colors">
                    <FiCheck className="w-4 h-4" />
                  </div>
                  <p className="text-gray-700 font-semibold">{benefit}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              whileHover={{ gap: 8 }}
              className="inline-flex items-center gap-2 btn btn-primary"
            >
              Request Contract Proposal <FiArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-brand rounded-lg overflow-hidden aspect-square flex items-center justify-center text-8xl shadow-2xl">
              📋
            </div>
            <motion.div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent rounded-lg opacity-20 blur-2xl"
              animate={{ scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
