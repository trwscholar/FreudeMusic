import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import logo from '../assets/freude music.jpg';

const About: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const features = [
    {
      icon: Music,
      title: 'Professional Teachers',
      description: 'Learn from experienced musicians with years of performance and teaching expertise'
    },
    {
      icon: Users,
      title: 'Learn Multiple Instruments',
      description: 'Choose from piano, guitar, violin, drums, vocals, and more with flexible scheduling'
    },
    {
      icon: Star,
      title: 'Performance Opportunities',
      description: 'Regular recitals, competitions, and showcases to build confidence and stage presence'
    }
  ];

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
    <section className="py-10 bg-white relative overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-5"
        style={{
          backgroundImage: `url('${logo}')`
        }}
      />
      
      {/* Content Overlay */}
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          ref={ref} 
          className="text-center mb-10"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6 px-4 sm:px-0"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Why Choose Us?
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0"
            variants={itemVariants}
          >
            Join thousands of students who have discovered their musical passion through our comprehensive programs and expert instruction.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link 
              to="/about"
              className="group inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Learn More About Us
              <ArrowRight size={20} className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              className="group bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:bg-amber-50/50 border border-gray-100 hover:border-amber-200 rounded-2xl"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <feature.icon 
                    size={64} 
                    className="text-amber-600 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 w-12 h-12 sm:w-16 sm:h-16" 
                  />
                  <div className="absolute inset-0 bg-amber-600/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4 text-center group-hover:text-amber-700 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default About;