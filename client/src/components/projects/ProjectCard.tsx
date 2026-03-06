import { motion } from 'framer-motion';

interface ProjectCardProps {
  image: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  demoLink: string;
  codeLink: string;
}

const ProjectCard = ({ 
  image, 
  title, 
  category, 
  description, 
  technologies, 
  demoLink, 
  codeLink 
}: ProjectCardProps) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden h-64">
        <img 
          src={image} 
          alt={`${title} project thumbnail`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
      </div>
      
      {/* Project Details */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-heading font-semibold text-gray-800">{title}</h3>
          <span className="text-xs font-medium text-primary bg-primary-50 px-2 py-1 rounded-full">{category}</span>
        </div>
        
        <p className="text-gray-600 mb-6">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech, index) => (
            <span key={index} className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">{tech}</span>
          ))}
        </div>
        
        <div className="flex space-x-4">
          <a 
            href={demoLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-primary hover:text-primary-700 font-medium transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
            Live Demo
          </a>
          <a 
            href={codeLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            View Code
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
