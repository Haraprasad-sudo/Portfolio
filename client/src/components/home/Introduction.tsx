import { motion } from 'framer-motion';

const Introduction = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div 
          className="md:col-span-5 lg:col-span-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000" 
            alt="Professional headshot portrait" 
            className="rounded-xl shadow-xl w-full h-auto" 
          />
        </motion.div>
        <motion.div 
          className="md:col-span-7 lg:col-span-8"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-6">
            Hello, I'm <span className="text-primary">Haraprasad Swain</span>
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            I'm an Associate Consultant with 1.5 years of experience in developing enterprise-level applications, specializing in SAI360 GRC solutions. I'm passionate about creating user-friendly, efficient web applications with modern technologies.
          </p>
          <p className="text-lg text-gray-700 mb-8">
            My approach combines technical expertise with strong problem-solving skills. I'm focused on building responsive and intuitive interfaces while ensuring efficient data flow and optimal performance.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-mono text-primary-700">HTML/CSS</p>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-mono text-primary-700">JavaScript</p>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-mono text-primary-700">Vue.js</p>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-mono text-primary-700">SQL</p>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <p className="font-mono text-primary-700">GraphQL</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Introduction;
