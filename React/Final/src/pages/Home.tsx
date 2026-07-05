import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  Heart,
  Star,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const Home: React.FC = () => {
  const upcomingEvents = [
    { date: 'Jan 15', event: 'Pongal Celebration', time: '6:00 AM - 8:00 PM' },
    { date: 'Jan 22', event: 'Monthly Abhishekam', time: '7:00 AM - 9:00 AM' },
    { date: 'Feb 5', event: 'Saraswati Puja', time: '5:30 AM - 12:00 PM' },
  ];

  const services = [
    { name: 'Daily Prayers', time: '6:00 AM & 7:00 PM', icon: Heart },
    { name: 'Special Puja', time: 'By Appointment', icon: Star },
    { name: 'Community Events', time: 'Weekends', icon: Users },
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section with Temple Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-float"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/1007025/pexels-photo-1007025.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            animationDuration: '20s'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-maroon-900/60 via-saffron-900/40 to-black/60"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 animate-fade-in">
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-saffron-400 to-maroon-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl border-4 border-saffron-200/30">
              <MapPin className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight font-serif drop-shadow-lg">
            <span className="bg-gradient-to-r from-saffron-100 via-white to-saffron-100 bg-clip-text text-transparent">
              Temple Management
            </span>
            <span className="block text-4xl md:text-5xl mt-6 text-saffron-200 font-light tracking-wide">
              Sacred Space Solutions
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-sand-100 leading-relaxed max-w-3xl mx-auto font-light">
            Streamline your temple operations with our comprehensive management system.
            Connect devotees, manage events, and maintain sacred traditions with modern efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-saffron-500 to-maroon-600 hover:from-saffron-600 hover:to-maroon-700 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl border border-saffron-400/50"
            >
              Get Started
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-md border-2 border-saffron-200/50 text-saffron-100 hover:bg-white hover:text-maroon-900 px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block p-3 bg-saffron-100 rounded-full mb-4 shadow-inner">
              <div className="w-12 h-12 bg-gradient-to-r from-saffron-500 to-maroon-600 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
            </div>
            <h2 className="text-5xl font-bold text-maroon-900 mb-6 font-serif">
              Management Features
            </h2>
            <p className="text-xl text-maroon-700 max-w-3xl mx-auto leading-relaxed">
              Comprehensive tools designed to enhance temple operations and strengthen community connections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-saffron-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-saffron-400 to-maroon-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg rotate-3 group-hover:rotate-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-maroon-900 mb-3 font-serif">{service.name}</h3>
                  <p className="text-maroon-600 flex items-center font-medium">
                    <Clock className="h-5 w-5 mr-2 text-saffron-600" />
                    {service.time}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-gradient-to-b from-transparent to-saffron-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block p-3 bg-saffron-100 rounded-full mb-4 shadow-inner">
              <div className="w-12 h-12 bg-gradient-to-r from-saffron-500 to-maroon-600 rounded-full flex items-center justify-center">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
            <h2 className="text-5xl font-bold text-maroon-900 mb-6 font-serif">
              Upcoming Events
            </h2>
            <p className="text-xl text-maroon-700 max-w-3xl mx-auto leading-relaxed">
              Stay connected with our sacred traditions and community celebrations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 border-saffron-500">
                <div className="flex items-start space-x-4">
                  <div className="bg-saffron-100 text-maroon-800 px-4 py-2 rounded-xl font-bold text-sm group-hover:bg-maroon-800 group-hover:text-white transition-all duration-300 shadow-sm">
                    {event.date}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-maroon-900 mb-2 font-serif">{event.event}</h3>
                    <p className="text-maroon-600 flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-saffron-600" />
                      {event.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white/60 backdrop-blur-md p-10 rounded-3xl border border-white/50 shadow-xl">
              <div className="inline-block p-3 bg-saffron-100 rounded-full mb-6 shadow-inner">
                <div className="w-12 h-12 bg-gradient-to-r from-saffron-500 to-maroon-600 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
              </div>
              <h2 className="text-5xl font-bold text-maroon-900 mb-6 font-serif">
                Connect With Us
              </h2>
              <p className="text-xl text-maroon-700 mb-10 leading-relaxed">
                Experience seamless temple management and join our thriving spiritual community.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md border border-saffron-100 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="h-7 w-7 text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-maroon-900 text-lg mb-1 font-serif">Address</h3>
                    <p className="text-maroon-700 leading-relaxed">123 Temple Street, Sacred City, SC 12345</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md border border-saffron-100 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-7 w-7 text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-maroon-900 text-lg mb-1 font-serif">Phone</h3>
                    <p className="text-maroon-700 leading-relaxed">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md border border-saffron-100 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="h-7 w-7 text-maroon-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-maroon-900 text-lg mb-1 font-serif">Email</h3>
                    <p className="text-maroon-700 leading-relaxed">info@templemanagement.org</p>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-block mt-10 bg-gradient-to-r from-saffron-500 to-maroon-600 hover:from-saffron-600 hover:to-maroon-700 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Contact Us
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://plus.unsplash.com/premium_photo-1697730409550-71858318f4c8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
                alt="Temple Interior"
                className="rounded-[2rem] shadow-2xl w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700 border-8 border-white/30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/50 via-transparent to-transparent rounded-[2rem] pointer-events-none"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-saffron-400 to-maroon-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white animate-bounce-slow">
                <MapPin className="h-16 w-16 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;