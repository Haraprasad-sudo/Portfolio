import { motion } from 'framer-motion';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  buttons?: React.ReactNode;
  height?: string;
}

const HeroSection = ({ 
  title, 
  subtitle, 
  backgroundImage, 
  buttons,
  height = "h-[60vh]"
}: HeroSectionProps) => {
  return (
    <div className={`relative ${height} overflow-hidden`}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={`${title} background`} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 hero-overlay"></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex flex-col justify-center">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">{title}</h1>
          {subtitle && <p className="text-xl text-gray-200 mb-8">{subtitle}</p>}
          {buttons && <div className="flex flex-col sm:flex-row gap-4">{buttons}</div>}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
