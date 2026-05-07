'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Services() {
  const t = useTranslations('Namespace');
  
  // Define type for services
  type ServiceItem = {
    title: string;
    desc: string;
    icon: string;
  };

  const services = t.raw('services') as ServiceItem[];

  return (
    <section className="py-24 bg-surface" id="services">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">
            {t('services_label')}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('services_title')}
          </h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white p-8 rounded-4xl border border-gray-100 shadow-fancy hover:shadow-lg hover:border-primary transition-all duration-300 relative overflow-hidden"
            >
              {/* Animated Background Blob */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <i className={`${service.icon} text-2xl group-hover:scale-110 transition-transform`} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
