import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Default testimonials data
const defaultTestimonials = [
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

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = true,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = React.useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const isActive = (index: number) => index === active;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8 font-sans antialiased relative">
      {/* Mobile Navigation Buttons - Outside Container */}
      <div className="md:hidden">
        <button
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 group flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 shadow-lg transform hover:scale-110"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next testimonial"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 group flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 shadow-lg transform hover:scale-110"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="relative grid grid-cols-1 gap-y-8 sm:gap-y-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
        {/* Image Section */}
        <div className="flex items-center justify-center">
          <div className="relative h-64 sm:h-80 w-full max-w-xs sm:max-w-sm">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{ opacity: 0, scale: 0.9, y: 50, rotate: `${Math.floor(Math.random() * 16) - 8}deg` }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.5,
                    scale: isActive(index) ? 1 : 0.9,
                    y: isActive(index) ? 0 : 20,
                    zIndex: isActive(index) ? testimonials.length : testimonials.length - Math.abs(index - active),
                    rotate: isActive(index) ? '0deg' : `${Math.floor(Math.random() * 16) - 8}deg`,
                  }}
                  exit={{ opacity: 0, scale: 0.9, y: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 origin-bottom"
                  style={{ perspective: '1000px' }}
                >
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    width={400}
                    height={400}
                    draggable={false}
                    className="h-full w-full rounded-2xl sm:rounded-3xl object-cover shadow-2xl"
                    onError={(e) => {
                      e.currentTarget.src = `https://placehold.co/500x500/e2e8f0/64748b?text=${testimonial.name.charAt(0)}`;
                      e.currentTarget.onerror = null;
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Text and Controls Section */}
        <div className="flex flex-col justify-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="space-y-4 sm:space-y-6"
              >
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-black">
                    {testimonials[active].name}
                  </h3>
                  <p className="text-sm sm:text-base text-amber-600 font-semibold">
                    {testimonials[active].designation}
                  </p>
                  <motion.p className="mt-4 sm:mt-8 text-base sm:text-lg text-gray-700 leading-relaxed">
                  "{testimonials[active].quote}"
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Desktop Navigation Buttons - Inside Container */}
            <div className="hidden md:flex gap-3 sm:gap-4 pt-8 sm:pt-12">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:scale-110"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-amber-700 transition-transform duration-300 group-hover:-translate-x-1" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:scale-110"
              >
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-amber-700 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function TestimonialsDemo() {
  return <AnimatedTestimonials testimonials={defaultTestimonials} />;
}