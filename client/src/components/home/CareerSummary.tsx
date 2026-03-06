import { motion } from 'framer-motion';

const CareerSummary = () => {
  const careerItems = [
    {
      icon: 'code',
      title: 'Frontend Developer',
      description: 'Experience in building responsive interfaces with HTML, CSS, JavaScript, and Vue.js. Focused on creating user-friendly and interactive web applications.',
      experience: '1.5 Years Experience'
    },
    {
      icon: 'pencil-ruler',
      title: 'GRC Solutions',
      description: 'Specialized in SAI360 GRC solutions, implementing custom functionality, and enhancing business workflow logic through JavaScript and Vue.js.',
      experience: '13 Months Experience'
    },
    {
      icon: 'chart-line',
      title: 'Database Expert',
      description: 'Proficient in SQL, PostgreSQL, and GraphQL. Experienced in writing advanced queries including recursive CTEs and complex joins for efficient data retrieval.',
      experience: '1.5 Years Experience'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">My Journey</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">A brief overview of my professional experience and career highlights.</p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {careerItems.map((item, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              variants={itemVariants}
            >
              <div className="flex items-center justify-center w-16 h-16 bg-primary-100 text-primary rounded-lg mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {item.icon === 'code' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  )}
                  {item.icon === 'pencil-ruler' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  )}
                  {item.icon === 'chart-line' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  )}
                </svg>
              </div>
              <h3 className="text-2xl font-heading font-semibold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-5">{item.description}</p>
              <p className="text-primary font-medium">{item.experience}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CareerSummary;
