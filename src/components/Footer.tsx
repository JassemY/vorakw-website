'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';

interface FooterProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Footer({ lang, t }: FooterProps) {
  const isRTL = lang === 'ar';

  const quickLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.projects, href: '#portfolio' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const socialLinks = [
    { icon: FiInstagram, label: 'Instagram', href: 'https://instagram.com/rafkuw' },
    { icon: FiFacebook, label: 'Facebook', href: '#' },
    { icon: FiLinkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <footer className="bg-brand-dark text-white">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center text-xl font-bold">
                  ⚙️
                </div>
                <div>
                  <h3 className="font-bold text-lg">RAFKUW</h3>
                  <p className="text-xs text-gray-400">Repair & Fix</p>
                </div>
              </div>
              <p className="text-sm text-gray-400">{t.footer.about}</p>

              {/* Social Links */}
              <div className="flex gap-4 mt-6">
                {socialLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, color: '#00A3E0' }}
                      className="text-gray-400 hover:text-brand-accent transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <h4 className="font-bold mb-6">{t.footer.links}</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-brand-accent transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h4 className="font-bold mb-6">{t.contact.title}</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="tel:+96550561428"
                    className="text-gray-400 hover:text-brand-accent transition-colors"
                  >
                    {t.contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:rafkuw23@gmail.com"
                    className="text-gray-400 hover:text-brand-accent transition-colors"
                  >
                    {t.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/rafkuw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-brand-accent transition-colors"
                  >
                    {t.contact.instagram}
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h4 className="font-bold mb-6">Get Updates</h4>
              <p className="text-sm text-gray-400 mb-4">Subscribe for latest news and offers</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:bg-gray-600 transition-colors"
                />
                <button className="px-4 py-2 bg-brand-accent rounded-lg text-white font-semibold hover:bg-brand-primary transition-colors text-sm">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700" />

          {/* Bottom Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 ${
              isRTL ? 'flex-row-reverse' : ''
            }`}
          >
            <p>{t.footer.rights}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-accent transition-colors">
                {t.footer.privacy}
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors">
                {t.footer.terms}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
