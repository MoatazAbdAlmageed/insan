'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Footer() {
  const t = useTranslations('Namespace');

  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-xl">إ</span>
              {t('title')}
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              {t('hero_desc').substring(0, 100)}...
            </p>
            <div className="flex gap-4">
              <a href={t('facebook_url')} target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href={`https://wa.me/${t('contact_phone')}`} target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <i className="fa-brands fa-whatsapp" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8 text-primary">{t('contact_title')}</h3>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-4">
                <i className="fa-solid fa-location-dot mt-1 text-primary" />
                <span>{t('address')}</span>
              </li>
              <li className="flex items-center gap-4">
                <i className="fa-solid fa-phone text-primary" />
                <a href={`tel:${t('contact_phone')}`} className="hover:text-white transition-colors">
                  {t('contact_phone')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8 text-primary">{t('quick_links')}</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#hero" className="hover:text-primary transition-colors">{t('link_home')}</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">{t('about_title')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('services_title')}</a></li>
              <li><a href="#donations" className="hover:text-primary transition-colors">{t('donations_title')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8 text-primary">{t('support_hours')}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t('hours_desc')}
            </p>
            <div className="bg-primary/10 p-6 rounded-2xl border border-primary/20">
              <p className="text-sm text-primary font-bold">{t('donation_phone_label')}</p>
              <p className="text-xl font-bold">{t('donation_phone')}</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>{t('footer_copy')}</p>
        </div>
      </div>
    </footer>
  );
}
