'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function About() {
  const t = useTranslations('Namespace');

  return (
    <section className="py-24 bg-white" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
              <img 
                src="/images/627498378_122115084981161645_2407750091170880224_n.jpg" 
                alt="Our Mission"
                className="rounded-4xl shadow-2xl relative z-10 w-full h-100 object-cover"
              />
              <div className="absolute -bottom-8 -right-8 glass p-8 rounded-3xl shadow-fancy z-20 hidden md:block">
                <div className="text-primary text-4xl font-bold mb-1">100%</div>
                <div className="text-gray-600 font-medium">Free for Orphans</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              {t('about_title')}
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-primary pl-6 py-2">
                &ldquo;{t('about_mission')}&rdquo;
              </p>
              <div className="bg-surface p-8 rounded-3xl border border-primary/10 shadow-sm">
                <div className="flex items-center gap-4 mb-4 text-primary">
                  <i className="fa-solid fa-hand-holding-heart text-2xl" />
                  <h3 className="text-xl font-bold">{t('about_beneficiaries')}</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
