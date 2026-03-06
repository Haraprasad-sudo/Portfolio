import { motion } from 'framer-motion';

const SkillsDisplay = () => {
  const skills = [
    {
      category: "Frontend Development",
      items: [
        "React.js / Next.js",
        "JavaScript / TypeScript",
        "HTML5 / CSS3",
        "Tailwind CSS / SASS",
        "Redux / Context API"
      ]
    },
    {
      category: "Backend Development",
      items: [
        "Node.js / Express",
        "MongoDB / PostgreSQL",
        "RESTful APIs",
        "GraphQL",
        "Firebase / AWS"
      ]
    },
    {
      category: "Design & Tools",
      items: [
        "Figma / Adobe XD",
        "UI/UX Design",
        "Git / GitHub",
        "Docker / CI/CD",
        "Jest / Testing Library"
      ]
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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">Technical Skills</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">A comprehensive set of technologies and tools I work with to deliver exceptional results.</p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skillGroup, groupIndex) => (
          <motion.div 
            key={groupIndex}
            className="bg-white p-8 rounded-xl shadow-sm"
            variants={itemVariants}
          >
            <h3 className="text-xl font-heading font-semibold text-gray-800 border-b border-gray-200 pb-4 mb-6">
              {skillGroup.category}
            </h3>
            <ul className="space-y-4">
              {skillGroup.items.map((skill, skillIndex) => (
                <li key={skillIndex} className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default SkillsDisplay;
