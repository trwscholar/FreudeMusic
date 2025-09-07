import React from 'react';
import { motion } from 'framer-motion';
import { Music, Users, Star, Award, Heart, Target } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import logo from '../assets/freude music.jpg';

const About: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [ref2, isVisible2] = useScrollAnimation();

  const features = [
    {
      icon: Music,
      title: 'Professional Teachers',
      description: 'Learn from experienced musicians with years of performance and teaching expertise'
    },
    {
      icon: Users,
      title: 'Multiple Instruments',
      description: 'Choose from piano, guitar, violin, drums, vocals, and more with flexible scheduling'
    },
    {
      icon: Star,
      title: 'Performance Opportunities',
      description: 'Regular recitals, competitions, and showcases to build confidence and stage presence'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Our students consistently achieve excellence in competitions and examinations'
    },
    {
      icon: Heart,
      title: 'Supportive Environment',
      description: 'A nurturing community where every student feels encouraged to grow and excel'
    },
    {
      icon: Target,
      title: 'Personalized Learning',
      description: 'Customized lesson plans tailored to each student\'s goals and learning style'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={ref} className="text-center mb-16">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-4 sm:mb-6 px-4 sm:px-0"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              About Us
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              For over 15 years, we've been dedicated to nurturing musical talents and inspiring creativity through professional instruction, performance opportunities, and a supportive learning environment.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 bg-white relative overflow-hidden">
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
          <div ref={ref2} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className={`group bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:bg-amber-50/50 border border-gray-100 hover:border-amber-200 ${
                  isVisible2 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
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
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12 bg-stone-50 relative overflow-hidden">
        {/* Musical Notes Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/685458/pexels-photo-685458.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        />
        
        {/* Content Overlay */}
        <div className="relative z-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6 sm:mb-8 px-4 sm:px-0">Our Mission</h2>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6 sm:mb-8 px-4 sm:px-0">
            At Harmony Music School, we believe that music has the power to transform lives. Our mission is to provide exceptional music education that not only teaches technical skills but also fosters creativity, builds confidence, and creates lifelong appreciation for the arts.
          </p>
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg mx-4 sm:mx-0">
            <blockquote className="text-lg sm:text-2xl italic text-amber-600 font-medium">
              "Music gives a soul to the universe, wings to the mind, flight to the imagination, and life to everything."
            </blockquote>
            <cite className="block mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">— Plato</cite>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default About;