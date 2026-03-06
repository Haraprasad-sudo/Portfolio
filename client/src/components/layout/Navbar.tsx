import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`fixed w-full bg-white bg-opacity-95 shadow-sm z-50 transition-all duration-300 ${isScrolled ? 'py-2 shadow-md' : 'py-4'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-heading font-bold text-primary">
            Portfolio
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className={`font-medium ${location === '/' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors`}>
              Home
            </Link>
            <Link href="/services" className={`font-medium ${location === '/services' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors`}>
              Services
            </Link>
            <Link href="/projects" className={`font-medium ${location === '/projects' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors`}>
              Projects
            </Link>
            <Link href="/contact" className={`font-medium ${location === '/contact' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors`}>
              Contact
            </Link>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden py-3 space-y-3 border-t border-gray-200 mt-4"
          >
            <Link href="/" className={`block font-medium ${location === '/' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors py-2`}>
              Home
            </Link>
            <Link href="/services" className={`block font-medium ${location === '/services' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors py-2`}>
              Services
            </Link>
            <Link href="/projects" className={`block font-medium ${location === '/projects' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors py-2`}>
              Projects
            </Link>
            <Link href="/contact" className={`block font-medium ${location === '/contact' ? 'text-primary' : 'text-gray-700 hover:text-primary'} transition-colors py-2`}>
              Contact
            </Link>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
