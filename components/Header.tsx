import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'AI Consultant', href: '#ai-consultant' },
    { name: 'Lookbook', href: '#lookbook' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-lg border-gray-200 py-3 shadow-sm' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className={`p-2 rounded-xl transition-colors duration-300 ${isScrolled ? 'bg-brand-purple text-white' : 'bg-white text-brand-purple'}`}>
            <Scissors size={20} />
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            SmartStyle
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
                isScrolled ? 'text-slate-600 hover:text-brand-purple' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-purple hover:bg-purple-800 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:scale-105 active:scale-95">
            Book Appointment
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 relative transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? 
            <X size={28} className="text-brand-dark" /> : 
            <Menu size={28} className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          }
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-3xl font-serif font-bold text-brand-dark hover:text-brand-purple transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <button className="mt-4 bg-brand-purple text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl">
          Book Now
        </button>
      </div>
    </header>
  );
};

export default Header;