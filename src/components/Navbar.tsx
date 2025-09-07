import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/freude music.jpg';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Teachers', path: '/teachers' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = (path: string) => {
    // Always navigate to the actual page
    navigate(path);
    // Scroll to top of the page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled || !isHomePage ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => handleNavClick('/')} className="flex items-center space-x-3 group">
            {isScrolled || !isHomePage ? (
              <img 
                src={logo} 
                alt="Freude Music" 
                className="h-10 sm:h-12 w-auto transform transition-all duration-500 group-hover:scale-110 opacity-0 animate-in fade-in-0 duration-300"
                style={{ 
                  opacity: isScrolled || !isHomePage ? 1 : 0,
                  transition: 'opacity 0.3s ease-in-out'
                }}
              />
            ) : (
              <h1 
                className="text-2xl sm:text-3xl font-medium text-white transform transition-all duration-500 group-hover:scale-105"
                style={{ 
                  fontFamily: 'Palatino Nova, Palatino, serif',
                  letterSpacing: '0.5px',
                  fontStyle: 'italic'
                }}
              >
                Freude Music
              </h1>
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.path)}
                className={`relative text-sm xl:text-base font-semibold transition-all duration-300 hover:text-amber-600 ${
                  isActive(item.path) ? 'text-amber-600' : isScrolled || !isHomePage ? 'text-black' : 'text-white'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-amber-600 transition-all duration-300 ${
                  isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="group bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 xl:px-6 py-2 xl:py-3 text-sm xl:text-base rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden"
            >
              <span className="relative z-10">Book Trial</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled || !isHomePage ? 'hover:bg-amber-50' : 'hover:bg-white/20'
            }`}
          >
            {isMobileMenuOpen ? (
              <X size={20} className={`${isScrolled || !isHomePage ? 'text-black' : 'text-white'} sm:w-6 sm:h-6`} />
            ) : (
              <Menu size={20} className={`${isScrolled || !isHomePage ? 'text-black' : 'text-white'} sm:w-6 sm:h-6`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className={`py-3 sm:py-4 space-y-1 sm:space-y-2 ${isScrolled || !isHomePage ? 'bg-white/95' : 'bg-black/80'} backdrop-blur-md rounded-lg mt-2`}>
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  handleNavClick(item.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg font-semibold transition-all duration-300 ${
                  isActive(item.path) 
                    ? 'bg-amber-600 text-white'
                    : isScrolled || !isHomePage
                      ? 'text-black hover:bg-amber-50 hover:text-amber-600'
                      : 'text-white hover:bg-white/20 hover:text-amber-300'
                }`}
              >
                {item.name}
              </button>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mx-3 sm:mx-4 mt-3 sm:mt-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg text-center transition-all duration-300"
            >
              Book Trial
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;