import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">FeeSarthi</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#product" className="text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors">Product</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors">How It Works</a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors">Features</a>
          <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors">Pricing</a>
          <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors">FAQ</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href="https://wa.me/919355337839?text=Hi,%20I%20would%20like%20to%20book%20a%20demo%20for%20FeeSarthi." 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-semibold shadow-sm hover:bg-[#128C7E] transition-colors"
          >
            Book Free Demo
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-lg p-4 flex flex-col gap-4">
          <a href="#product" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Product</a>
          <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">How It Works</a>
          <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Features</a>
          <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Pricing</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">FAQ</a>
          <div className="h-px bg-slate-100 my-2"></div>
          <a 
            href="https://wa.me/919355337839?text=Hi,%20I%20would%20like%20to%20book%20a%20demo%20for%20FeeSarthi." 
            target="_blank" 
            rel="noopener noreferrer"
            className="mx-4 mt-2 text-center text-sm font-semibold bg-[#25D366] text-white px-5 py-3 rounded-full shadow-sm hover:bg-[#128C7E]"
          >
            Book Free Demo
          </a>
        </div>
      )}
    </nav>
  );
}
