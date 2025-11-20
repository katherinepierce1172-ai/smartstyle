import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { getStyleConsultation } from '../services/aiService';
import { ConsultationResponse, StyleConsultationData } from '../types';

const AIStyleConsultant: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [formData, setFormData] = useState<StyleConsultationData>({
    hairLength: 'Shoulder Length',
    hairTexture: 'Wavy',
    styleGoal: 'Low Maintenance',
    concern: 'Frizz',
  });
  const [result, setResult] = useState<ConsultationResponse | null>(null);
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');
    setError(null);
    try {
      const consultation = await getStyleConsultation(formData);
      setResult(consultation);
      setBookingCode(`AI-${Math.floor(1000 + Math.random() * 9000)}`);
      setStep('result');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
      setStep('form');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="ai-consultant" className="py-32 relative overflow-hidden bg-white">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-brand-lavender rounded-full blur-3xl opacity-40"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-teal-50 rounded-full blur-3xl opacity-40"></div>
        </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-purple-100 overflow-hidden border border-white flex flex-col lg:flex-row min-h-[600px]">
          
          {/* Left Side: Brand/Visuals */}
          <div className="lg:w-5/12 bg-brand-purple text-white p-12 md:p-16 flex flex-col justify-between relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-lightPurple to-brand-purple opacity-90"></div>
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             
             <div className="relative z-10">
                <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md border border-white/10">
                    <Sparkles className="text-white" size={28} />
                </div>
                <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                    Unsure what <br/> suits you?
                </h3>
                <p className="text-purple-100 text-lg leading-relaxed font-light max-w-sm">
                    Our SmartStyle AI analyzes thousands of trends to find the perfect cut and color for your unique profile.
                </p>
             </div>

             <div className="relative z-10 mt-12 pt-12 border-t border-white/10">
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                        <img className="w-10 h-10 rounded-full border-2 border-brand-purple" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="User" />
                        <img className="w-10 h-10 rounded-full border-2 border-brand-purple" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="User" />
                        <img className="w-10 h-10 rounded-full border-2 border-brand-purple" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64" alt="User" />
                    </div>
                    <div className="text-sm">
                        <p className="font-bold">Join 10k+ others</p>
                        <p className="text-purple-200 text-xs">finding their style today</p>
                    </div>
                </div>
             </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:w-7/12 p-8 md:p-16 bg-white flex flex-col justify-center">
            
            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
                <div>
                    <h4 className="text-3xl font-serif font-bold text-slate-900 mb-2">Create Your Profile</h4>
                    <p className="text-slate-500">Tell us a bit about your hair to get started.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Length</label>
                    <div className="relative">
                        <select name="hairLength" value={formData.hairLength} onChange={handleChange} className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all appearance-none font-medium text-slate-700">
                        <option>Pixie / Short</option>
                        <option>Chin Length</option>
                        <option>Shoulder Length</option>
                        <option>Mid-Back</option>
                        <option>Long</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Texture</label>
                    <div className="relative">
                        <select name="hairTexture" value={formData.hairTexture} onChange={handleChange} className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all appearance-none font-medium text-slate-700">
                            <option>Straight</option>
                            <option>Wavy</option>
                            <option>Curly</option>
                            <option>Coily</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Style Goal</label>
                    <div className="relative">
                        <select name="styleGoal" value={formData.styleGoal} onChange={handleChange} className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all appearance-none font-medium text-slate-700">
                            <option>Low Maintenance</option>
                            <option>Professional</option>
                            <option>Trendy / Edgy</option>
                            <option>Volume Boost</option>
                            <option>Special Occasion</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Concern</label>
                    <input 
                        type="text" 
                        name="concern" 
                        value={formData.concern} 
                        onChange={handleChange}
                        placeholder="e.g. Dryness, Split Ends..."
                        className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all font-medium text-slate-700"
                    />
                  </div>
                </div>

                {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2">
                        <span className="font-bold">Error:</span> {error}
                    </div>
                )}

                <button type="submit" className="w-full group bg-brand-dark hover:bg-brand-purple text-white py-5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 text-lg">
                    <Sparkles size={20} className="group-hover:animate-spin" /> 
                    Generate My Look
                </button>
              </form>
            )}

            {step === 'loading' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 animate-fade-in py-12">
                    <div className="relative">
                        <div className="w-20 h-20 border-4 border-brand-lavender border-t-brand-purple rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles size={24} className="text-brand-purple animate-pulse" />
                        </div>
                    </div>
                    <div>
                        <h4 className="text-2xl font-serif font-bold text-slate-800 mb-2">Consulting the AI...</h4>
                        <p className="text-slate-500">Reviewing current trends and your hair profile.</p>
                    </div>
                </div>
            )}

            {step === 'result' && result && (
                <div className="space-y-8 animate-slide-up">
                    <div className="flex items-center gap-3 text-brand-teal mb-2">
                        <CheckCircle2 size={24} />
                        <span className="font-bold uppercase tracking-wide text-sm">Recommendation Ready</span>
                    </div>
                    
                    <div>
                        <h3 className="text-4xl font-serif font-bold text-slate-900 mb-4">{result.suggestion}</h3>
                        <div className="bg-purple-50 p-8 rounded-2xl border border-purple-100 relative">
                             <div className="absolute top-0 left-0 w-1 h-full bg-brand-purple rounded-l-2xl"></div>
                             <h5 className="font-bold text-brand-purple mb-2 text-sm uppercase tracking-wider">Stylist Notes</h5>
                            <p className="text-slate-700 text-lg leading-relaxed italic">"{result.reasoning}"</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 border-t border-gray-100 pt-6">
                         <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Maintenance</span>
                            <span className={`font-bold text-lg ${
                                result.maintenanceLevel === 'High' ? 'text-red-500' : 
                                result.maintenanceLevel === 'Medium' ? 'text-yellow-600' : 
                                'text-brand-teal'
                            }`}>{result.maintenanceLevel}</span>
                         </div>
                         <div className="h-10 w-px bg-gray-200"></div>
                         <div className="flex flex-col">
                             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Book Code</span>
                             <span className="font-mono font-bold text-slate-600 text-lg">{bookingCode}</span>
                         </div>
                    </div>

                    <div className="flex gap-4 pt-2">
                        <button className="flex-1 bg-brand-purple text-white py-4 rounded-xl font-bold hover:bg-brand-dark transition-colors shadow-lg">
                            Book This Style
                        </button>
                        <button onClick={() => setStep('form')} className="px-6 py-4 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-colors text-slate-600 hover:text-brand-purple flex items-center gap-2">
                            <RefreshCw size={20} /> Reset
                        </button>
                    </div>
                </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default AIStyleConsultant;