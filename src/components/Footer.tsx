import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/freude music.jpg';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Teachers', path: '/teachers' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4 sm:space-y-6">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src={logo} 
                alt="Freude Music" 
                className="h-12 sm:h-16 w-auto"
              />
            </motion.div>
            <motion.p 
              className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Nurturing musical talents and inspiring creativity through professional instruction and performance opportunities. Join our community of passionate musicians today.
            </motion.p>
            
            {/* Contact Info */}
            <motion.div 
              className="space-y-2 sm:space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center space-x-2 sm:space-x-3 text-gray-300">
                <Phone size={14} className="text-amber-600 sm:w-4 sm:h-4" />
                <span className="text-sm sm:text-base">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 text-gray-300">
                <Mail size={14} className="text-amber-600 sm:w-4 sm:h-4" />
                <span className="text-sm sm:text-base">info@freudemusic.com</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 text-gray-300">
                <MapPin size={14} className="text-amber-600 sm:w-4 sm:h-4" />
                <span className="text-sm sm:text-base">123 Music Avenue, Music City, MC 12345</span>
              </div>
            </motion.div>
          </div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 text-amber-600">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                >
                  <Link 
                    to={link.path}
                    className="text-sm sm:text-base text-gray-300 hover:text-amber-600 transition-colors duration-300 relative group block"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 text-amber-600">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="group p-2 sm:p-3 bg-gray-800 hover:bg-amber-600 rounded-lg transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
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
                    <social.icon 
                    size={18} 
                    className="text-gray-300 group-hover:text-white transition-colors duration-300"
                    />
                  </motion.div>
                </motion.a>
              ))}
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-6 sm:mt-8">
              <h5 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-white">Stay Updated</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-2 sm:px-3 py-2 text-sm sm:text-base bg-gray-800 text-white border border-gray-700 rounded-l-lg focus:border-amber-600 focus:outline-none transition-colors duration-300"
                />
                <button className="bg-amber-600 hover:bg-amber-700 px-3 sm:px-4 py-2 rounded-r-lg transition-colors duration-300">
                  <Mail size={14} className="sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-800 py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
            © 2025 Harmony Music School. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-end space-x-4 sm:space-x-6 text-xs sm:text-sm">
            <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors duration-300 whitespace-nowrap">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors duration-300 whitespace-nowrap">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors duration-300 whitespace-nowrap">Cookie Policy</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;