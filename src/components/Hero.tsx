import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Users, Award, Music, Volume2, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNote, setCurrentNote] = useState(0);

  const musicalNotes = ['♪', '♫', '♬', '♩', '♭', '♯', '𝄞', '𝄢'];
  
  const achievements = [
    { icon: Users, number: '500+', label: 'Students' },
    { icon: Award, number: '15+', label: 'Years' },
    { icon: Star, number: '98%', label: 'Success' },
    { icon: Music, number: '50+', label: 'Shows' }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const interval = setInterval(() => {
      setCurrentNote((prev) => (prev + 1) % musicalNotes.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  // Floating notes animation variants
  const noteVariants = {
    animate: {
      y: [-20, -60, -20],
      x: [-10, 10, -10],
      rotate: [0, 15, -15, 0],
      scale: [1, 1.2, 1],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(182, 139, 64, 0.3)), url('https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        />
        
        {/* Animated Musical Notes - More Dynamic */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-amber-400/40 font-bold"
              style={{
                left: `${10 + i * 8}%`,
                top: `${15 + (i % 5) * 15}%`,
                fontSize: `${2 + (i % 3)}rem`,
              }}
              variants={noteVariants}
              animate="animate"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.3 }}
            >
              {musicalNotes[i % musicalNotes.length]}
            </motion.div>
          ))}
        </div>

        {/* Floating Orbs */}
        <motion.div 
          className="absolute top-1/4 right-1/4 w-40 h-40 bg-amber-600/20 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/5 w-32 h-32 bg-white/15 rounded-full blur-xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.6, 0.2],
            x: [0, -25, 0],
            y: [0, 15, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Main Title with Musical Animation */}
          <motion.div 
            className="mb-8"
            variants={itemVariants}
          >
            <motion.div 
              className="inline-flex items-center bg-amber-600/20 backdrop-blur-sm text-amber-200 px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 border border-amber-400/30"
              whileHover={{ scale: 1.05 }}
            >
              <Volume2 size={16} className="mr-2" />
              Premier Music Education Since 2009
            </motion.div>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4 sm:px-0">
              <motion.span 
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Discover Your
              </motion.span>
              <motion.span 
                className="block text-amber-400 relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                Musical Journey
                <motion.div 
                  className="absolute -inset-2 bg-amber-600/20 rounded-lg blur-lg"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [0.95, 1.05, 0.95]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
              variants={itemVariants}
            >
              Transform your passion into skill with world-class instruction and performance opportunities
            </motion.p>
          </motion.div>

          {/* CTA Buttons - Fixed and Professional */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-8 sm:mb-12 px-4 sm:px-0"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact"
                className="group bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transform transition-all duration-300 hover:shadow-2xl hover:shadow-amber-600/30 relative overflow-hidden w-full sm:w-64 text-center inline-block"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Headphones size={20} className="mr-2" />
                  Enroll Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact"
                className="group border-2 border-amber-400 text-amber-400 hover:text-white hover:bg-amber-600 hover:border-amber-600 font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transform transition-all duration-300 relative overflow-hidden w-full sm:w-64 text-center inline-block"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Play size={20} className="mr-2" />
                  Book Free Trial
                </span>
                <div className="absolute inset-0 bg-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Achievement Stats - Redesigned */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto px-4 sm:px-0"
            variants={itemVariants}
          >
            {achievements.map((stat, index) => (
              <motion.div 
                key={index}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 sm:p-4 text-center group hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  <stat.icon 
                    size={24} 
                      className="mx-auto mb-1 sm:mb-2 text-amber-400 group-hover:text-amber-300 transition-colors duration-300" 
                  />
                </motion.div>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;