import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Teachers: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const teachers = [
    {
      name: 'Sarah Chen',
      specialty: 'Piano & Music Theory',
      image: 'https://images.pexels.com/photos/10254340/pexels-photo-10254340.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      bio: 'Master of Music from Juilliard with 15 years of teaching experience.',
      experience: '15+ years'
    },
    {
      name: 'Marcus Johnson',
      specialty: 'Guitar & Bass',
      image: 'https://images.pexels.com/photos/8472848/pexels-photo-8472848.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      bio: 'Professional guitarist who has toured internationally.',
      experience: '12+ years'
    },
    {
      name: 'Elena Rodriguez',
      specialty: 'Vocals & Performance',
      image: 'https://images.pexels.com/photos/6671694/pexels-photo-6671694.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      bio: 'Opera singer and vocal coach with extensive performance background.',
      experience: '10+ years'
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
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920&h=1080&auto=format&fit=crop&ixlib=rb-4.0.3')`
        }}
      />
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920&h=1080&auto=format&fit=crop&ixlib=rb-4.0.3')`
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
            Meet Our Expert Teachers
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0"
            variants={itemVariants}
          >
            Learn from accomplished musicians and dedicated educators who are passionate about sharing their expertise.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {teachers.map((teacher, index) => (
            <motion.div 
              key={teacher.name}
              className="relative h-80 sm:h-96 perspective-1000"
              variants={itemVariants}
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
                flippedCard === index ? 'rotate-y-180' : ''
              }`}>
                {/* Front Card */}
                <div className="absolute inset-0 backface-hidden">
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-500 h-full flex flex-col border border-gray-100">
                    <div className="relative overflow-hidden rounded-t-2xl h-48 sm:h-64">
                      <img 
                        src={teacher.image} 
                        alt={teacher.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                    <div className="p-4 sm:p-6 flex-1 flex flex-col justify-center text-center">
                      <h3 className="text-lg sm:text-xl font-bold text-black mb-2">
                        {teacher.name}
                      </h3>
                      <p className="text-sm sm:text-base text-amber-600 font-semibold">
                        {teacher.specialty}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Back Card */}
                <div className="absolute inset-0 backface-hidden rotate-y-180">
                  <div className="bg-amber-600 rounded-2xl shadow-lg h-full flex flex-col justify-center p-4 sm:p-6 text-white text-center">
                    <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{teacher.name}</h3>
                    <p className="text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">{teacher.bio}</p>
                    <div className="mt-auto">
                      <span className="inline-block bg-white/20 px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-full">
                        {teacher.experience}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link 
            to="/teachers"
            className="group inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Meet All Teachers
            <ArrowRight size={20} className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default Teachers;