import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Gallery6 } from './ui/gallery6';

const Programs: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const programs = [
    {
      id: "piano",
      title: "Piano Lessons",
      summary: "Classical and contemporary piano instruction for all skill levels, from beginner scales to advanced compositions.",
      url: "/programs",
      image: "https://images.pexels.com/photos/164743/pexels-photo-164743.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: "guitar",
      title: "Guitar Classes",
      summary: "Acoustic and electric guitar lessons covering rock, jazz, classical, and contemporary styles with performance opportunities.",
      url: "/programs",
      image: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: "violin",
      title: "Violin Training",
      summary: "Traditional and modern violin techniques with ensemble opportunities and solo performance coaching.",
      url: "/programs",
      image: "https://images.pexels.com/photos/7095034/pexels-photo-7095034.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: "vocals",
      title: "Vocal Coaching",
      summary: "Professional voice training, breathing techniques, and performance coaching for all vocal styles and ages.",
      url: "/programs",
      image: "https://images.pexels.com/photos/7521301/pexels-photo-7521301.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: "drums",
      title: "Drum Lessons",
      summary: "Rhythm mastery and coordination training across all musical styles from rock to jazz to world music.",
      url: "/programs",
      image: "https://images.pexels.com/photos/164967/pexels-photo-164967.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      id: "saxophone",
      title: "Saxophone Classes",
      summary: "Jazz, classical, and contemporary saxophone performance with improvisation and music theory instruction.",
      url: "/programs",
      image: "https://images.pexels.com/photos/30073776/pexels-photo-30073776.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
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
    <section className="py-8 bg-gradient-to-br from-amber-50 via-amber-25 to-yellow-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          ref={ref} 
          className="text-center mb-8"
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
            Featured Programs
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0"
            variants={itemVariants}
          >
            Discover your musical journey with our comprehensive instrument programs designed for every age and skill level.
          </motion.p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Gallery6 
            heading="Our Music Programs"
            demoUrl="/programs"
            items={programs}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;