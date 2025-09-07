import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AnimatedTestimonials } from './ui/animated-testimonials';

const Testimonials: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();

  const testimonials = [
    {
      quote: "This music school transformed my daughter's confidence. She went from shy to performing solos in just one year! The teachers are incredibly patient and supportive.",
      name: "Jennifer Walsh",
      designation: "Parent of Piano Student",
      src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote: "The teachers here are incredibly knowledgeable and passionate. I've learned more in 6 months than I did in years of self-teaching guitar. The performance opportunities are amazing!",
      name: "Marcus Johnson",
      designation: "Adult Guitar Student",
      src: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote: "The performance opportunities gave me real stage experience and confidence. Now I'm comfortable performing anywhere! The recitals are professionally organized and so inspiring.",
      name: "Emma Thompson",
      designation: "Teen Violin Student",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote: "Professional instruction in a warm, encouraging environment. My son absolutely loves his violin lessons here and looks forward to them every week. Highly recommended!",
      name: "Robert Martinez",
      designation: "Parent of Violin Student",
      src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote: "The vocal coaching here is exceptional. My range has improved dramatically and I've gained so much confidence in my singing abilities. The teachers really understand how to bring out the best in each student.",
      name: "Fatima Al-Jamil",
      designation: "Adult Vocal Student",
      src: "https://images.unsplash.com/photo-1557053910-d9eadeed1c58?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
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
            What Our Students Say
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-12 px-4 sm:px-0"
            variants={itemVariants}
          >
            Hear from our amazing community of students and parents about their musical journey with us
          </motion.p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <AnimatedTestimonials testimonials={testimonials} />
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;