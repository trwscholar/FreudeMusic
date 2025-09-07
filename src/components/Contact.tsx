import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };
  return (
    <section className="py-10 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-10" variants={itemVariants}>
            <motion.h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6 px-4 sm:px-0"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Ready to Start Your Musical Journey?
            </motion.h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0">
              Contact us today to learn more about our programs and schedule a trial lesson.
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto justify-center"
            >
              Get In Touch
              <ArrowRight size={20} className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
          >
            <motion.div 
              className="group flex items-center space-x-3 sm:space-x-4 p-4 sm:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-amber-50 rounded-xl border border-gray-100"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="bg-amber-600 p-3 sm:p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Phone size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm sm:text-base">Call Us</p>
                <p className="text-gray-600 text-sm sm:text-base">(555) 123-4567</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="group flex items-center space-x-3 sm:space-x-4 p-4 sm:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-amber-50 rounded-xl border border-gray-100"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="bg-amber-600 p-3 sm:p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Mail size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm sm:text-base">Email Us</p>
                <p className="text-gray-600 text-xs sm:text-sm">info@harmonymusicschool.com</p>
                <p className="text-gray-600 text-xs sm:text-sm">info@freudemusic.com</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="group flex items-center space-x-3 sm:space-x-4 p-4 sm:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-amber-50 rounded-xl border border-gray-100 sm:col-span-2 lg:col-span-1"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="bg-amber-600 p-3 sm:p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                <MapPin size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm sm:text-base">Visit Us</p>
                <p className="text-gray-600 text-sm sm:text-base">123 Music Avenue</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;