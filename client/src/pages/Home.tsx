import { motion } from 'framer-motion';
import { Link } from 'wouter';
import HeroSection from '@/components/layout/HeroSection';
import Introduction from '@/components/home/Introduction';
import CareerSummary from '@/components/home/CareerSummary';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection
        title="Building Digital Experiences That Matter"
        subtitle="Full-stack developer creating intuitive and impactful web solutions."
        backgroundImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
        height="h-[90vh] md:h-[85vh]"
        buttons={
          <>
            <Link href="/projects">
              <a className="px-8 py-4 bg-primary hover:bg-primary-700 text-white font-medium rounded-lg transition-colors text-center">
                View My Work
              </a>
            </Link>
            <Link href="/contact">
              <a className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white font-medium rounded-lg transition-colors text-center">
                Get In Touch
              </a>
            </Link>
          </>
        }
      />
      <Introduction />
      <CareerSummary />
    </motion.div>
  );
};

export default Home;
