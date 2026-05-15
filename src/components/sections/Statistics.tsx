'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface StatisticsProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Statistics({ lang, t }: StatisticsProps) {
  const stats = [
    { value: 18, label: t.stats.technicians, emoji: '👨‍🔧' },
    { value: 20, label: t.stats.assistants, emoji: '👥' },
    { value: 2, label: t.stats.mechanical, emoji: '⚙️' },
    { value: 3, label: t.stats.electrical, emoji: '⚡' },
    { value: 2, label: t.stats.generators, emoji: '🔋' },
  ];

  const CounterAnimation = ({ value }: { value: number }) => {
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      const interval = setInterval(() => {
        setCount((prev) => (prev < value ? prev + 1 : value));
      }, 50);
      return () => clearInterval(interval);
    }, [value]);

    return <span>{count}</span>;
  };

  return (
    <section className="section-padding bg-gradient-to-br from-brand-primary to-brand-accent text-white relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">{t.stats.title}</h2>
          <div className="w-20 h-1 bg-white mx-auto rounded-full opacity-50" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              {/* Icon */}
              <motion.div
                className="text-5xl mb-4 group-hover:scale-125 transition-transform"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              >
                {stat.emoji}
              </motion.div>

              {/* Value */}
              <motion.div
                className="text-4xl font-bold mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <CounterAnimation value={stat.value} />
                <span className="text-2xl">+</span>
              </motion.div>

              {/* Label */}
              <p className="text-sm font-semibold opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
