import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Teachers: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const teachers = [
    {
      name: 'Sarah Chen',
      specialty: 'Piano & Music Theory',
      image: 'https://images.pexels.com/photos/10254340/pexels-photo-10254340.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Master of Music from Juilliard with 15 years of teaching experience. Specializes in classical piano and advanced music theory.',
      experience: '15+ years',
      achievements: ['Juilliard Graduate', 'Concert Pianist', 'Music Theory Expert']
    },
    {
      name: 'Marcus Johnson',
      specialty: 'Guitar & Bass',
      image: 'https://images.pexels.com/photos/8472848/pexels-photo-8472848.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Professional guitarist who has toured internationally. Expert in rock, jazz, and classical guitar styles.',
      experience: '12+ years',
      achievements: ['International Touring', 'Multi-Genre Expert', 'Session Musician']
    },
    {
      name: 'Elena Rodriguez',
      specialty: 'Vocals & Performance',
      image: 'https://images.pexels.com/photos/6671694/pexels-photo-6671694.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Opera singer and vocal coach with extensive performance background. Teaches all vocal styles and stage presence.',
      experience: '10+ years',
      achievements: ['Opera Singer', 'Vocal Coach', 'Performance Expert']
    },
    {
      name: 'David Kim',
      specialty: 'Drums & Percussion',
      image: 'https://images.pexels.com/photos/8472848/pexels-photo-8472848.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Session drummer for major recording artists. Specializes in all styles from rock to jazz to world music.',
      experience: '18+ years',
      achievements: ['Session Drummer', 'Multi-Style Expert', 'Recording Artist']
    },
    {
      name: 'Lisa Wang',
      specialty: 'Violin & Chamber Music',
      image: 'https://images.pexels.com/photos/7095034/pexels-photo-7095034.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'First chair violinist with the City Symphony Orchestra. Passionate about chamber music and ensemble performance.',
      experience: '14+ years',
      achievements: ['Symphony Orchestra', 'Chamber Music', 'Competition Winner']
    },
    {
      name: 'James Thompson',
      specialty: 'Saxophone & Jazz',
      image: 'https://images.pexels.com/photos/30073776/pexels-photo-30073776.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Jazz saxophonist and composer with multiple album releases. Teaches improvisation and jazz theory.',
      experience: '16+ years',
      achievements: ['Jazz Composer', 'Album Artist', 'Improvisation Master']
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
              Meet Our Teachers
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Learn from accomplished musicians and dedicated educators who are passionate about sharing their expertise and inspiring the next generation of musicians.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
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
            {teachers.map((teacher, index) => (
              <div 
                key={teacher.name}
                className={`relative h-80 sm:h-96 perspective-1000 transform transition-all duration-700 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setFlippedCard(index)}
                onMouseLeave={() => setFlippedCard(null)}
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
                        <p className="text-sm sm:text-base text-amber-600 font-semibold mb-2">
                          {teacher.specialty}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600">
                          {teacher.experience}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Back Card */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="bg-amber-600 rounded-2xl shadow-lg h-full flex flex-col justify-center p-4 sm:p-6 text-white">
                      <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-center">{teacher.name}</h3>
                      <p className="text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed text-center">{teacher.bio}</p>
                      <div className="space-y-1 sm:space-y-2">
                        {teacher.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center text-xs sm:text-sm">
                            <div className="w-2 h-2 bg-white rounded-full mr-2" />
                            {achievement}
                          </div>
                        ))}
                      </div>
                      <div className="mt-auto text-center">
                        <span className="inline-block bg-white/20 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                          {teacher.experience}
                        </span>
                      </div>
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

export default Teachers;