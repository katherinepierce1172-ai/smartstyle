import React from 'react';
import { Scissors, Sparkles, Droplet, User, Zap, Crown, Star } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  { id: '1', name: 'Signature Cut', price: '$24.99', duration: '30 min', description: 'Consultation, precision shear cut, and professional style.' },
  { id: '2', name: 'Full Spectrum Color', price: '$65.00+', duration: '90 min', description: 'Vibrant, long-lasting all-over color customized to your skin tone.' },
  { id: '3', name: 'Dimensional Balayage', price: '$85.00+', duration: '120 min', description: 'Hand-painted highlights for a natural, sun-kissed depth.' },
  { id: '4', name: 'Keratin Treatment', price: '$45.00', duration: '45 min', description: 'Smoothing therapy to eliminate frizz and enhance shine.' },
  { id: '5', name: 'Gentleman’s Grooming', price: '$22.00', duration: '25 min', description: 'Precision clipper or shear cut with a hot towel finish.' },
  { id: '6', name: 'Bridal & Event Styling', price: '$55.00+', duration: '60 min', description: 'Intricate updos and styling for your most important moments.' },
];

const ServiceCard: React.FC<{ service: ServiceItem; icon: React.ReactNode }> = ({ service, icon }) => (
  <div className="group relative p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lavender rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150 opacity-50"></div>
    
    <div className="relative z-10">
      <div className="w-14 h-14 bg-white border border-gray-100 shadow-md rounded-2xl flex items-center justify-center text-brand-purple mb-8 group-hover:bg-brand-purple group-hover:text-white transition-all duration-500 group-hover:rotate-6">
        {icon}
      </div>
      
      <div className="flex justify-between items-baseline mb-3">
        <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-brand-purple transition-colors">{service.name}</h3>
        <span className="font-mono font-medium text-slate-500">{service.price}</span>
      </div>
      
      <p className="text-slate-500 text-sm mb-6 leading-relaxed font-light">{service.description}</p>
      
      <div className="flex items-center justify-between border-t border-gray-50 pt-4">
        <div className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400">
          <Zap size={12} className="mr-1 text-brand-gold" />
          {service.duration}
        </div>
        <span className="text-xs font-bold text-brand-teal opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
          Book Now &rarr;
        </span>
      </div>
    </div>
  </div>
);

const ServiceMenu: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold text-brand-purple tracking-[0.2em] uppercase mb-4">Our Expertise</h2>
          <h3 className="text-5xl font-serif font-bold text-slate-900 mb-6">Curated Services for <br/><span className="italic text-brand-teal">Every Texture</span></h3>
          <p className="text-slate-600 text-lg font-light">
            We believe in transparent pricing and exceptional skill. Choose from our signature menu designed to maintain your health and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard service={services[0]} icon={<Scissors size={24} />} />
          <ServiceCard service={services[1]} icon={<Droplet size={24} />} />
          <ServiceCard service={services[2]} icon={<Sparkles size={24} />} />
          <ServiceCard service={services[3]} icon={<Crown size={24} />} />
          <ServiceCard service={services[4]} icon={<User size={24} />} />
          <ServiceCard service={services[5]} icon={<Star size={24} />} />
        </div>
      </div>
    </section>
  );
};

export default ServiceMenu;