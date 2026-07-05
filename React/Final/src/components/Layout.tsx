import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  LogIn,
  UserPlus,
  Phone,
  AlertTriangle,
  Menu,
  X,
  MapPin
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Login', href: '/login', icon: LogIn },
    { name: 'Sign Up', href: '/signup', icon: UserPlus },
    { name: 'Contact', href: '/contact', icon: Phone },
    { name: 'Issues', href: '/issues', icon: AlertTriangle },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-sand-50 bg-mandala-pattern bg-fixed">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-md border-b border-saffron-200 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-saffron-500 to-maroon-600 rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-maroon-900 font-serif tracking-wide">Temple Management</h1>
                <p className="text-sm text-saffron-600 font-medium tracking-wider uppercase">Sacred Space Solutions</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-2">
                {navigation.filter(item => !['Login', 'Sign Up'].includes(item.name)).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${isActive(item.href)
                          ? 'bg-saffron-100 text-maroon-800 shadow-inner font-semibold'
                          : 'text-gray-600 hover:text-maroon-700 hover:bg-saffron-50'
                        }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive(item.href) ? 'text-saffron-600' : ''}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Auth Buttons */}
              <div className="flex items-center space-x-3 pl-4 border-l border-saffron-200">
                <Link
                  to="/login"
                  className="text-maroon-700 hover:text-saffron-600 px-4 py-2 rounded-full transition-all duration-200 font-medium hover:bg-saffron-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-saffron-500 to-maroon-600 hover:from-saffron-600 hover:to-maroon-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Sign Up
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-maroon-800 hover:bg-saffron-50 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-saffron-100 animate-fade-in">
              <nav className="flex flex-col space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive(item.href)
                          ? 'bg-saffron-100 text-maroon-900 border-l-4 border-saffron-500'
                          : 'text-gray-600 hover:text-maroon-700 hover:bg-saffron-50'
                        }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-maroon-900 text-sand-100 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-saffron-500 rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="h-5 w-5 text-maroon-900" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-saffron-100">Temple Management</h3>
              </div>
              <p className="text-sand-200 leading-relaxed font-light">
                A sacred digital space dedicated to preserving traditions and facilitating spiritual connection for our community.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-saffron-200 border-b border-maroon-700 pb-2 inline-block">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-sand-100 hover:text-saffron-400 transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-saffron-500 rounded-full mr-2"></span>Home</Link></li>
                <li><Link to="/contact" className="text-sand-100 hover:text-saffron-400 transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-saffron-500 rounded-full mr-2"></span>Contact Us</Link></li>
                <li><Link to="/issues" className="text-sand-100 hover:text-saffron-400 transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-saffron-500 rounded-full mr-2"></span>Report Issues</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-saffron-200 border-b border-maroon-700 pb-2 inline-block">Contact Info</h4>
              <div className="space-y-4 text-sand-200">
                <p className="flex items-start"><MapPin className="h-5 w-5 mr-3 text-saffron-500 mt-0.5" /> 123 Temple Street<br />Sacred City, SC 12345</p>
                <p className="flex items-center"><Phone className="h-5 w-5 mr-3 text-saffron-500" /> (555) 123-4567</p>
                <p className="flex items-center"><span className="w-5 h-5 mr-3 flex items-center justify-center text-saffron-500 font-bold">@</span> info@templemanagement.org</p>
              </div>
            </div>
          </div>

          <div className="border-t border-maroon-800 mt-12 pt-8 text-center text-sand-300 text-sm">
            <p>&copy; 2025 Temple Management System. Om Shanti.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;