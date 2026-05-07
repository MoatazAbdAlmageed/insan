'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Hero() {
  const t = useTranslations('Namespace');

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-white pt-20" id="home">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-[100px] -z-10" />
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" 
      />

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-secondary font-bold text-lg mb-4 tracking-wider">
                {t('slogan')}
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
                {t('title').split(' ').map((word, i) => (
                  <span key={i} className={word === 'إنسان' || word === 'Insan' ? 'text-primary' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {t('hero_desc')}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-fancy hover:bg-opacity-90 transition-all flex items-center gap-3"
                >
                  <i className="fa-solid fa-calendar-check" />
                  {t('cta_contact')}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary border-2 border-primary px-10 py-4 rounded-full font-bold hover:bg-primary/5 transition-all flex items-center gap-3"
                >
                  <i className="fa-solid fa-heart" />
                  {t('cta_donate')}
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Hero Image / Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-4xl overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="/images/625403982_122114993487161645_7350086630895691510_n.jpg" 
                alt="Children Rehabilitation"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -right-10 glass p-6 rounded-3xl shadow-lg z-20 max-w-50"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                  <i className="fa-solid fa-check" />
                </div>
                <span className="font-bold text-gray-800">100% Care</span>
              </div>
              <p className="text-xs text-gray-500">Professional rehabilitation services for children.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
