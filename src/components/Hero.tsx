import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-20 min-h-screen flex items-center justify-center overflow-hidden relative">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
          alt="Institute Classroom Background" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full flex flex-col items-center text-center mt-10">
        
        <div className="inline-flex px-4 py-1.5 bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-sm font-bold uppercase tracking-widest rounded-full mb-8 backdrop-blur-md">
          Smart Institute Management
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 max-w-4xl">
          Stop managing your institute from <span className="text-indigo-400">scattered spreadsheets</span>, registers & WhatsApp.
        </h1>
        
        <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl">
          Manage students, batches, fees, payments, attendance and reminders from one simple platform. Built specifically for growing coaching centers.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 mb-12">
          <a 
            href="https://wa.me/919355337839?text=Hi,%20I%20would%20like%20to%20book%20a%20demo%20for%20FeeSarthi." 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-[#25D366] text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl shadow-emerald-900/20 hover:bg-[#128C7E] hover:scale-105 transition-all duration-300"
          >
            Book a Free Demo
            <ArrowRight size={22} />
          </a>
          <a href="#interactive-demo" className="inline-flex justify-center items-center gap-2 bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md">
            Try Interactive Demo
          </a>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-300 font-medium bg-slate-900/40 px-6 py-3 rounded-full backdrop-blur-md border border-white/5">
          <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-400" /> Simple to use</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
          <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-400" /> Built for growing institutes</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
          <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-emerald-400" /> 100% Data Security</span>
        </div>
        
      </div>
    </section>
  );
}
