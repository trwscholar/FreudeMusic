import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Users, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Programs: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const programs = [
    {
      name: 'Piano',
      image: 'https://images.pexels.com/photos/164743/pexels-photo-164743.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Classical and contemporary piano lessons for all skill levels',
      duration: '30-60 min',
      groupSize: '1-on-1',
      level: 'Beginner to Advanced',
      price: 'From $80/lesson'
    },
    {
      name: 'Guitar',
      image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Acoustic and electric guitar instruction from beginner to advanced',
      duration: '30-60 min',
      groupSize: '1-on-1 or Small Groups',
      level: 'All Levels',
      price: 'From $75/lesson'
    },
    {
      name: 'Violin',
      image: 'https://images.pexels.com/photos/7095034/pexels-photo-7095034.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Traditional and modern violin techniques with ensemble opportunities',
      duration: '45-60 min',
      groupSize: '1-on-1',
      level: 'Beginner to Professional',
      price: 'From $90/lesson'
    },
    {
      name: 'Vocals',
      image: 'https://images.pexels.com/photos/7521301/pexels-photo-7521301.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Vocal training, breathing techniques, and performance coaching',
      duration: '45-60 min',
      groupSize: '1-on-1 or Groups',
      level: 'All Ages',
      price: 'From $85/lesson'
    },
    {
      name: 'Drums',
      image: 'https://images.pexels.com/photos/164967/pexels-photo-164967.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Rhythm, coordination, and percussion mastery across all styles',
      duration: '45-60 min',
      groupSize: '1-on-1',
      level: 'Beginner to Advanced',
      price: 'From $85/lesson'
    },
    {
      name: 'Saxophone',
      image: 'https://images.pexels.com/photos/30073776/pexels-photo-30073776.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Jazz, classical, and contemporary saxophone performance',
      duration: '45-60 min',
      groupSize: '1-on-1',
      level: 'Intermediate to Advanced',
      price: 'From $95/lesson'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-4 sm:mb-6 px-4 sm:px-0"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Our Programs
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Discover your musical journey with our comprehensive instrument programs designed for every age and skill level.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12 bg-white relative overflow-hidden">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-5"
          style={{
            backgroundImage: `url('/src/assets/freude music.jpg')`
          }}
        />
        
        {/* Content Overlay */}
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {programs.map((program, index) => (
              <div 
                key={program.name}
                className={`group cursor-pointer transform transition-all duration-500 hover:-translate-y-3 hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-500 overflow-hidden border border-gray-100 group-hover:border-amber-200 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <img 
                      src={program.image} 
                      alt={program.name}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Price Badge */}
                    <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-amber-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                      {program.price}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 sm:p-6 flex-1 flex flex-col">
                    <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 sm:mb-3 group-hover:text-amber-600 transition-colors duration-300">
                      {program.name}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed flex-1">
                      {program.description}
                    </p>
                    
                    {/* Program Details */}
                    <div className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                      <div className="flex items-center text-xs sm:text-sm text-gray-600">
                        <Clock size={14} className="mr-2 text-amber-600 sm:w-4 sm:h-4" />
                        {program.duration}
                      </div>
                      <div className="flex items-center text-xs sm:text-sm text-gray-600">
                        <Users size={14} className="mr-2 text-amber-600 sm:w-4 sm:h-4" />
                        {program.groupSize}
                      </div>
                      <div className="flex items-center text-xs sm:text-sm text-gray-600">
                        <Star size={14} className="mr-2 text-amber-600 sm:w-4 sm:h-4" />
                        {program.level}
                      </div>
                    </div>
                    
                    {/* Learn More Button */}
                    <div className="flex items-center text-sm sm:text-base text-amber-600 font-semibold group-hover:text-amber-700 transition-colors duration-300 mt-auto">
                      Learn More
                      <ArrowRight 
                        size={16} 
                        className="ml-2 transform transition-transform duration-300 group-hover:translate-x-2" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;