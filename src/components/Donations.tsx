'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Donations() {
  const t = useTranslations('Namespace');

  return (
    <section className="py-24 bg-white" id="donations">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-surface rounded-4xl p-12 border border-primary/10 shadow-fancy relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6"
              >
                <i className="fa-solid fa-hand-holding-dollar text-3xl" />
              </motion.div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t('donations_title')}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 shrink-0">
                    <i className="fa-solid fa-building-columns" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-gray-900">{t('management_label')}</h3>
                    <p className="text-gray-600 leading-relaxed">{t('donations_management')}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 shrink-0">
                    <i className="fa-solid fa-heart-pulse" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-gray-900">{t('destination_label')}</h3>
                    <p className="text-gray-600 leading-relaxed">{t('donations_destination')}</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary p-10 rounded-3xl text-white text-center flex flex-col justify-center shadow-lg">
                <h3 className="text-2xl font-bold mb-6">{t('how_to_donate')}</h3>
                <p className="text-lg opacity-90 mb-8">{t('donations_cta')}</p>
                <div className="bg-white/10 py-6 rounded-2xl border border-white/20 backdrop-blur-sm">
                  <span className="text-sm uppercase tracking-widest opacity-70 block mb-2">{t('donation_phone_label')}</span>
                  <a href={`tel:${t('donation_phone')}`} className="text-3xl font-bold tracking-wider hover:text-secondary transition-colors">
                    {t('donation_phone')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
