import { motion } from 'framer-motion';
import HeroSection from '@/components/layout/HeroSection';
import SkillsDisplay from '@/components/services/SkillsDisplay';
import ServiceCard from '@/components/services/ServiceCard';
import { services } from '@/data/services';

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection
        title="Services & Expertise"
        subtitle="Specialized services tailored to your project needs with a focus on quality and results."
        backgroundImage="https://images.unsplash.com/photo-1618477388954-7852f32655ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
      />
      
      <SkillsDisplay />
      
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">Services Offered</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Specialized solutions tailored to meet your specific project requirements.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
