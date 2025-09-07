import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Gallery: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const images = [
    {
      url: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      alt: 'Guitar performance',
      category: 'Performance'
    },
    {
      url: 'https://images.pexels.com/photos/164743/pexels-photo-164743.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      alt: 'Piano lesson',
      category: 'Lessons'
    },
    {
      url: 'https://images.pexels.com/photos/164967/pexels-photo-164967.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      alt: 'Drum practice',
      category: 'Practice'
    },
    {
      url: 'https://images.pexels.com/photos/7521301/pexels-photo-7521301.jpeg?auto=compress&cs=tinysrgb&w=400&h=350&fit=crop',
      alt: 'Vocal performance',
      category: 'Performance'
    },
    {
      url: 'https://images.pexels.com/photos/7095034/pexels-photo-7095034.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      alt: 'Violin student',
      category: 'Lessons'
    },
    {
      url: 'https://images.pexels.com/photos/30073776/pexels-photo-30073776.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      alt: 'Saxophone lesson',
      category: 'Lessons'
    },
    {
      url: 'https://images.pexels.com/photos/1205062/pexels-photo-1205062.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      alt: 'Music ensemble',
      category: 'Ensemble'
    },
    {
      url: 'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg?auto=compress&cs=tinysrgb&w=400&h=350&fit=crop',
      alt: 'Music theory class',
      category: 'Theory'
    },
    {
      url: 'https://images.pexels.com/photos/1537086/pexels-photo-1537086.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      alt: 'Student recital',
      category: 'Recital'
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
              Gallery
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Moments from our vibrant musical community - capturing the joy, dedication, and achievements of our students and teachers.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8 bg-white relative overflow-hidden">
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
          <div ref={ref} className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
            {images.map((image, index) => (
              <div 
                key={index}
                className={`group cursor-pointer break-inside-avoid transform transition-all duration-700 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
                  <img 
                    src={image.url} 
                    alt={image.alt}
                    className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4 sm:pb-6">
                    <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 px-2">
                      <span className="font-bold text-base sm:text-lg block">{image.category}</span>
                      <span className="text-xs sm:text-sm opacity-90">{image.alt}</span>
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

export default Gallery;