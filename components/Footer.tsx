import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-24 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-white/10 pb-16">
        
        <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">SmartStyle</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Redefining the salon experience with affordable luxury and AI-driven personalization. Conveniently located nationwide.
            </p>
            <div className="flex gap-5 pt-2">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-brand-purple hover:text-white transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-brand-purple hover:text-white transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-brand-purple hover:text-white transition-all"><Twitter size={18} /></a>
            </div>
        </div>

        <div>
            <h4 className="font-bold text-lg mb-8 text-brand-lavender">Menu</h4>
            <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-brand-teal transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-teal rounded-full"></span>Haircuts & Styling</a></li>
                <li><a href="#" className="hover:text-brand-teal transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-teal rounded-full"></span>Color Services</a></li>
                <li><a href="#" className="hover:text-brand-teal transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-teal rounded-full"></span>Treatments</a></li>
                <li><a href="#" className="hover:text-brand-teal transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-teal rounded-full"></span>Textured Hair</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold text-lg mb-8 text-brand-lavender">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Franchise</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold text-lg mb-8 text-brand-lavender">Contact</h4>
            <div className="space-y-4 text-slate-400 text-sm">
                <div className="flex gap-3 items-start">
                    <MapPin size={18} className="mt-1 shrink-0 text-brand-teal" />
                    <p>2000+ Locations Nationwide.<br/>Headquarters: Minneapolis, MN</p>
                </div>
                <div className="flex gap-3 items-center">
                    <Phone size={18} className="shrink-0 text-brand-teal" />
                    <p>1-800-SMART-STYLE</p>
                </div>
                <div className="flex gap-3 items-center">
                    <Mail size={18} className="shrink-0 text-brand-teal" />
                    <p>concierge@smartstyle.com</p>
                </div>
            </div>
            <button className="mt-6 w-full py-3 border border-white/20 rounded-lg hover:bg-white hover:text-brand-dark transition-all font-bold text-sm tracking-wide">
                Find a Salon
            </button>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
        <p>&copy; 2024 SmartStyle Hair Salons. All rights reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-400">Privacy</a>
            <a href="#" className="hover:text-slate-400">Terms</a>
            <a href="#" className="hover:text-slate-400">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;