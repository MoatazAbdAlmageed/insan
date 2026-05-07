'use client';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { motion, useScroll } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Header() {
  const t = useTranslations('Namespace');
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navLinks = [
    { href: '#home', label: t('link_home') },
    { href: '#about', label: t('about_title') },
    { href: '#services', label: t('services_title') },
    { href: '#evaluation', label: t('tips_title') },
    { href: '#donations', label: t('donations_title') },
    { href: '#contact', label: t('contact_title') },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-xl">إ</span>
            <span className="hidden sm:inline">{t('title')}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              locale={pathname.includes('/ar') ? 'en' : 'ar'}
              className="px-4 py-2 rounded-full border border-gray-200 text-sm font-bold hover:bg-gray-50 transition-all"
            >
              {pathname.includes('/ar') ? 'EN' : 'AR'}
            </Link>
            <a
              href="#donations"
              className="hidden sm:block bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-fancy hover:bg-opacity-90 transition-all"
            >
              {t('cta_donate_short')}
            </a>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
