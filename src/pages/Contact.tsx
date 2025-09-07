import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    instrument: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', instrument: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const instruments = [
    'Piano', 'Guitar', 'Violin', 'Vocals', 'Drums', 'Saxophone', 'Other'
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
              Get In Touch
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Ready to start your musical journey? Contact us today to learn more about our programs and schedule a trial lesson.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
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
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Form */}
            <div className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500 border border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4 sm:mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 hover:border-amber-300"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 hover:border-amber-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 hover:border-amber-300"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="instrument" className="block text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                      Interested Instrument
                    </label>
                    <select
                      id="instrument"
                      name="instrument"
                      value={formData.instrument}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 hover:border-amber-300"
                    >
                      <option value="">Select an instrument</option>
                      {instruments.map((instrument) => (
                        <option key={instrument} value={instrument}>{instrument}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 hover:border-amber-300 resize-none"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 text-sm sm:text-base rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send size={16} className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1 sm:w-5 sm:h-5" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </form>
              </div>
            </div>
            
            {/* Contact Info */}
            <div className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}>
              <div className="space-y-6 sm:space-y-8">
                {/* Contact Details */}
                <div className="space-y-4 sm:space-y-6">
                  <div className="group flex items-center space-x-4 p-6 rounded-xl hover:bg-amber-50 transition-colors duration-300 border border-gray-100">
                    <div className="bg-amber-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <Phone size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">Phone</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="group flex items-center space-x-4 p-6 bg-white rounded-xl hover:bg-amber-50 transition-colors duration-300 border border-gray-100 shadow-md">
                    <div className="bg-amber-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <Mail size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">Email</p>
                      <p className="text-gray-600">info@harmonymusicschool.com</p>
                      <p className="text-gray-600">info@freudemusic.com</p>
                    </div>
                  </div>
                  
                  <div className="group flex items-center space-x-4 p-6 bg-white rounded-xl hover:bg-amber-50 transition-colors duration-300 border border-gray-100 shadow-md">
                    <div className="bg-amber-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <MapPin size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">Location</p>
                      <p className="text-gray-600">123 Music Avenue<br />Harmony City, HC 12345</p>
                    </div>
                  </div>

                  <div className="group flex items-center space-x-4 p-6 bg-white rounded-xl hover:bg-amber-50 transition-colors duration-300 border border-gray-100 shadow-md">
                    <div className="bg-amber-600 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <Clock size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">Hours</p>
                      <p className="text-gray-600">Mon-Fri: 9AM-8PM<br />Sat-Sun: 10AM-6PM</p>
                    </div>
                  </div>
                </div>
                
                {/* Map */}
                <div className="h-48 sm:h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-500">
                  <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={36} className="text-amber-600 mx-auto mb-3 sm:w-12 sm:h-12 sm:mb-4" />
                      <p className="text-gray-700 font-semibold text-base sm:text-lg">Interactive Map</p>
                      <p className="text-xs sm:text-sm text-gray-600">Visit us at our studio</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;