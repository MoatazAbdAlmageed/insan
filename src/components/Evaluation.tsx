'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Evaluation() {
  const t = useTranslations('Namespace');
  const signs = t.raw('evaluation_signs') as string[];

  return (
    <section className="py-24 bg-surface" id="evaluation">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
              {t('evaluation_title')}
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              {t('evaluation_message')}
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-4xl shadow-fancy border border-gray-100"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
                <i className="fa-solid fa-triangle-exclamation text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{t('evaluation_warning_title')}</h3>
            </div>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {t('evaluation_warning_desc')}
            </p>

            <ul className="space-y-4">
              {signs.map((sign, index) => (
                <li key={index} className="flex items-start gap-4 text-gray-700">
                  <div className="mt-1.5 w-2 h-2 bg-primary rounded-full shrink-0" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-4xl blur-3xl -z-10" />
            <div className="bg-primary text-white p-10 rounded-4xl shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <i className="fa-solid fa-lightbulb" />
                {t('tips_title')}
              </h3>
              <p className="text-lg opacity-90 leading-relaxed">
                {t('tips_desc')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
