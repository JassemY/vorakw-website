'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface ContactProps {
  lang: 'en' | 'ar';
  t: any;
}

export default function Contact({ lang, t }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
    emergency: false,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create WhatsApp message
      const message = `Hello RAFKUW!

Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Service Needed: ${formData.service}
Emergency: ${formData.emergency ? 'Yes' : 'No'}

Please contact me as soon as possible.`;

      const whatsappURL = `https://wa.me/96550561428?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, '_blank');

      toast.success(t.form.success);
      setFormData({ name: '', phone: '', location: '', service: '', emergency: false });
    } catch (error) {
      toast.error(t.form.error);
    } finally {
      setLoading(false);
    }
  };

  const services = [
    'HVAC Maintenance',
    'Compressor Repair',
    'Chiller Maintenance',
    'Emergency Support',
    'Annual Contract',
    'Other',
  ];

  const contactInfo = [
    {
      icon: FiPhone,
      title: 'Phone',
      value: t.contact.phone,
      link: 'tel:+96550561428',
    },
    {
      icon: FiMail,
      title: 'Email',
      value: t.contact.email,
      link: 'mailto:rafkuw23@gmail.com',
    },
    {
      icon: FiMapPin,
      title: 'Location',
      value: 'Kuwait',
      link: '#',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-brand-primary mb-4">{t.contact.title}</h2>
          <p className="text-gray-600 text-lg">{t.contact.description}</p>
          <div className="w-20 h-1 bg-gradient-brand mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Contact Details */}
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={i}
                    href={info.link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center text-white group-hover:bg-brand-accent transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-600">{info.title}</p>
                      <p className="text-lg font-bold text-brand-primary group-hover:text-brand-accent">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <a
                href="tel:+96550561428"
                className="w-full btn btn-primary flex items-center justify-center gap-2"
              >
                <FiPhone className="w-4 h-4" />
                {t.contact.callNow}
              </a>
              <a
                href="https://wa.me/96550561428"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn btn-accent flex items-center justify-center gap-2"
              >
                {t.contact.whatsapp}
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.form.name}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-primary focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.form.phone}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-primary focus:outline-none transition-colors"
                placeholder="+965"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.form.location}
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-primary focus:outline-none transition-colors"
                placeholder="Building or area name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.form.service}
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-primary focus:outline-none transition-colors"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="emergency"
                id="emergency"
                checked={formData.emergency}
                onChange={handleChange}
                className="w-4 h-4 text-brand-primary cursor-pointer"
              />
              <label htmlFor="emergency" className="text-sm font-semibold text-gray-700 cursor-pointer">
                {t.form.emergency}
              </label>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full btn btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <FiSend className="w-4 h-4" />
              {loading ? 'Sending...' : t.form.submit}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
