'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { translations } from '@/config/translations';
import Header from '@/components/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import MissionVision from '@/components/sections/MissionVision';
import Values from '@/components/sections/Values';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import Team from '@/components/sections/Team';
import Statistics from '@/components/sections/Statistics';
import Clients from '@/components/sections/Clients';
import Contracts from '@/components/sections/Contracts';
import Contact from '@/components/sections/Contact';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Footer from '@/components/Footer';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage?.getItem('lang') as 'en' | 'ar' | null;
    if (savedLang) {
      setLang(savedLang);
      document.documentElement.lang = savedLang;
      document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = lang === 'en' ? 'ar' : 'en';
    setLang(newLang);
    localStorage?.setItem('lang', newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  if (!mounted) return null;

  const t = translations[lang];
  const isRTL = lang === 'ar';

  return (
    <div className={isRTL ? 'rtl' : 'ltr'}>
      <Header lang={lang} toggleLanguage={toggleLanguage} t={t} />
      <main>
        <Hero lang={lang} t={t} />
        <About lang={lang} t={t} />
        <MissionVision lang={lang} t={t} />
        <Values lang={lang} t={t} />
        <Services lang={lang} t={t} />
        <Portfolio lang={lang} t={t} />
        <Team lang={lang} t={t} />
        <Statistics lang={lang} t={t} />
        <Clients lang={lang} t={t} />
        <Contracts lang={lang} t={t} />
        <Contact lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
