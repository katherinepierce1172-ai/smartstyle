import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceMenu from './components/ServiceMenu';
import AIStyleConsultant from './components/AIStyleConsultant';
import Footer from './components/Footer';
import { ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-teal selection:text-white">
      <Header />
      
      <main>
        <Hero />
        <ServiceMenu />
        
        {/* Newsletter Promo Section */}
        <section className="py-20 bg-brand-dark relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute left-0 top-0 w-64 h-64 bg-brand-teal rounded-full blur-[100px] opacity-20 transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-purple rounded-full blur-[100px] opacity-20 transform translate-x-1/2 translate-y-1/2"></div>

          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="text-white max-w-xl">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Unlock Exclusive Offers</h3>
              <p className="text-slate-300 text-lg font-light">Join our VIP list for style tips, early access to bookings, and <span className="text-brand-teal font-semibold">15% off</span> your first visit.</p>
            </div>
            <div className="flex w-full md:w-auto gap-3 bg-white/5 p-2 rounded-2xl backdrop-blur-sm border border-white/10">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent px-6 py-4 text-white placeholder-slate-400 focus:outline-none w-full md:w-72 font-medium"
              />
              <button className="bg-brand-teal text-brand-dark font-bold px-8 py-4 rounded-xl hover:bg-teal-400 transition-colors shrink-0">
                Join
              </button>
            </div>
          </div>
        </section>

        <AIStyleConsultant />
        
        {/* Modern Lookbook Grid */}
        <section id="lookbook" className="py-32 bg-brand-light">
            <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h2 className="text-xs font-bold text-brand-purple tracking-[0.2em] uppercase mb-4">Inspiration Gallery</h2>
                    <h3 className="text-5xl font-serif font-bold text-slate-900">Real Clients. <span className="text-brand-teal">Real Style.</span></h3>
                </div>
                <a href="#" className="group flex items-center gap-2 text-slate-500 hover:text-brand-purple font-semibold transition-colors">
                    View full gallery 
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 max-w-7xl mx-auto h-[600px]">
                <div className="h-full rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-lg">
                    <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80" alt="Hair style" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-medium">Textured Bob</p>
                    </div>
                </div>
                <div className="h-[90%] rounded-[2rem] overflow-hidden relative group md:mt-auto cursor-pointer shadow-lg">
                     <img src="https://images.unsplash.com/photo-1595476103518-941dd8988a4b?auto=format&fit=crop&w=800&q=80" alt="Hair style" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-medium">Golden Balayage</p>
                    </div>
                </div>
                <div className="h-full rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-lg">
                     <img src="https://images.unsplash.com/photo-1522337360705-8b13d52c03cc?auto=format&fit=crop&w=800&q=80" alt="Hair style" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-medium">Modern Shag</p>
                    </div>
                </div>
                <div className="h-[90%] rounded-[2rem] overflow-hidden relative group md:mt-auto cursor-pointer shadow-lg">
                     <img src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80" alt="Hair style" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-medium">Silk Press</p>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;