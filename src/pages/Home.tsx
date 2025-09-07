import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Programs from '../components/Programs';
import Teachers from '../components/Teachers';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Gallery from '../components/Gallery';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <div className="bg-white">
        <div id="about-section">
          <About />
        </div>
      </div>
      <div className="bg-gradient-to-br from-amber-50 via-amber-25 to-yellow-50">
        <div id="programs-section">
          <Programs />
        </div>
      </div>
      <div className="bg-white">
        <div id="teachers-section">
          <Teachers />
        </div>
      </div>
      <div className="bg-gradient-to-br from-amber-50 via-amber-25 to-yellow-50">
        <Testimonials />
      </div>
      <div className="bg-gradient-to-br from-amber-50 via-amber-25 to-yellow-50">
        <div id="gallery-section">
          <Gallery />
        </div>
      </div>
      <div className="bg-white">
        <div id="contact-section">
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default Home;