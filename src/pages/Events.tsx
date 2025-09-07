import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Plus, Music, Star, Ticket } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: 'recital' | 'workshop' | 'competition' | 'concert';
  capacity: number;
  registered: number;
  image: string;
  price?: string;
}

const Events: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Spring Student Recital',
      date: '2025-03-15',
      time: '7:00 PM',
      location: 'Main Concert Hall',
      description: 'Join us for our annual spring recital featuring performances by students of all ages and skill levels.',
      type: 'recital',
      capacity: 200,
      registered: 145,
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'Jazz Improvisation Workshop',
      date: '2025-02-28',
      time: '2:00 PM',
      location: 'Studio A',
      description: 'Learn the fundamentals of jazz improvisation with renowned saxophonist Marcus Johnson.',
      type: 'workshop',
      capacity: 25,
      registered: 18,
      image: 'https://images.pexels.com/photos/3693120/pexels-photo-3693120.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      price: '$45'
    },
    {
      id: '3',
      title: 'Regional Music Competition',
      date: '2025-04-20',
      time: '10:00 AM',
      location: 'City Music Center',
      description: 'Annual competition for intermediate and advanced students. Categories include solo and ensemble performances.',
      type: 'competition',
      capacity: 100,
      registered: 67,
      image: 'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      price: '$25'
    },
    {
      id: '4',
      title: 'Faculty Concert Series',
      date: '2025-03-08',
      time: '8:00 PM',
      location: 'Main Concert Hall',
      description: 'Experience our talented faculty in an evening of classical and contemporary performances.',
      type: 'concert',
      capacity: 250,
      registered: 189,
      image: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      price: '$20'
    }
  ]);

  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    type: 'recital',
    capacity: 50,
    price: ''
  });

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'recital': return Music;
      case 'workshop': return Users;
      case 'competition': return Star;
      case 'concert': return Ticket;
      default: return Calendar;
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'recital': return 'bg-blue-100 text-blue-600';
      case 'workshop': return 'bg-green-100 text-green-600';
      case 'competition': return 'bg-purple-100 text-purple-600';
      case 'concert': return 'bg-amber-100 text-amber-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEvent.title && newEvent.date && newEvent.time && newEvent.location) {
      const event: Event = {
        id: Date.now().toString(),
        title: newEvent.title,
        date: newEvent.date,
        time: newEvent.time,
        location: newEvent.location,
        description: newEvent.description || '',
        type: newEvent.type as Event['type'],
        capacity: newEvent.capacity || 50,
        registered: 0,
        image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
        price: newEvent.price
      };
      
      setEvents([...events, event]);
      setNewEvent({
        title: '',
        date: '',
        time: '',
        location: '',
        description: '',
        type: 'recital',
        capacity: 50,
        price: ''
      });
      setShowAddForm(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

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
              Upcoming Events
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              Join us for exciting musical events, workshops, and performances throughout the year.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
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
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {events.map((event, index) => {
              const EventIcon = getEventTypeIcon(event.type);
              return (
                <div 
                  key={event.id}
                  className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-amber-200 overflow-hidden ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Event Image */}
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    
                    {/* Event Type Badge */}
                    <div className={`absolute top-2 sm:top-4 left-2 sm:left-4 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold capitalize ${getEventTypeColor(event.type)}`}>
                      <EventIcon size={14} className="inline mr-1 sm:w-4 sm:h-4" />
                      {event.type}
                    </div>
                    
                    {/* Price Badge */}
                    {event.price && (
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-amber-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                        {event.price}
                      </div>
                    )}
                  </div>
                  
                  {/* Event Content */}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 sm:mb-3 group-hover:text-amber-600 transition-colors duration-300">
                      {event.title}
                    </h3>
                    
                    {/* Event Details */}
                    <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
                      <div className="flex items-center text-sm sm:text-base text-gray-600">
                        <Calendar size={14} className="mr-2 sm:mr-3 text-amber-600 sm:w-4 sm:h-4" />
                        <span className="font-medium text-xs sm:text-sm">{formatDate(event.date)}</span>
                      </div>
                      <div className="flex items-center text-sm sm:text-base text-gray-600">
                        <Clock size={14} className="mr-2 sm:mr-3 text-amber-600 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">{event.time}</span>
                      </div>
                      <div className="flex items-center text-sm sm:text-base text-gray-600">
                        <MapPin size={14} className="mr-2 sm:mr-3 text-amber-600 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">{event.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                      {event.description}
                    </p>
                    
                    {/* Capacity Bar */}
                    <div className="mb-4 sm:mb-6">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Registration</span>
                        <span>{event.registered}/{event.capacity}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-amber-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    {/* Register Button */}
                    <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 sm:py-3 text-sm sm:text-base rounded-lg transform transition-all duration-300 hover:scale-105 group-hover:shadow-lg">
                      {event.registered >= event.capacity ? 'Event Full' : 'Register Now'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Events;