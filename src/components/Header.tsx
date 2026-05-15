'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiGlobe, FiPhone } from 'react-icons/fi';

interface HeaderProps {
  lang: 'en' | 'ar';
  toggleLanguage: () => void;
  t: any;
}

export default function Header({ lang, toggleLanguage, t }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isRTL = lang === 'ar';

  const menuItems = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.projects, href: '#portfolio' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              ⚙️
            </div>
            <div>
              <h1 className="text-lg font-bold text-brand-primary">RAFKUW</h1>
              <p className="text-xs text-gray-500 font-semibold">Repair & Fix</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex items-center gap-8"
          >
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="text-sm font-semibold text-gray-700 hover:text-brand-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+96550561428"
              className="hidden sm:flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-accent transition-colors"
            >
              <FiPhone className="w-4 h-4" />
              <span className="text-sm">+965 5056 1428</span>
            </a>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle language"
            >
              <FiGlobe className="w-5 h-5 text-gray-600" />
              <span className="text-xs font-bold ml-1 inline text-brand-primary">
                {lang === 'en' ? 'العربية' : 'EN'}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden md:hidden"
        >
          <nav className="flex flex-col gap-4 py-4 border-t border-gray-100">
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="text-sm font-semibold text-gray-700 hover:text-brand-primary transition-colors pl-4"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
    </header>
  );
}
