import React from 'react';
import { ChevronRight, Star, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite]"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-purple/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl space-y-8 opacity-0 animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-medium border border-white/20 shadow-lg">
            <Star size={12} className="text-brand-gold fill-brand-gold" />
            <span className="tracking-wider uppercase">Premier Styling Experience</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            Define Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lavender to-brand-teal">Signature</span> Look.
          </h1>
          
          <p className="text-lg text-gray-200 max-w-lg leading-relaxed font-light">
            Where artistry meets innovation. Experience our AI-powered consultations and expert styling in a sanctuary designed for your transformation.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-6">
            <button className="group bg-white text-brand-dark px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-1 flex items-center justify-center gap-2">
              Book Appointment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group bg-white/5 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all hover:bg-white/10 flex items-center justify-center gap-2">
              Explore Services
              <ChevronRight size={18} className="text-brand-teal" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-2 opacity-70">
        <span className="text-[10px] uppercase tracking-[0.3em] text-white font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;