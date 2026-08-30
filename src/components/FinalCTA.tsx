import React from 'react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0ZjQ2ZTUiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoMTJ2MTJIMzZ6TTI0IDM0aDEydjEySDI0ek0xMiAzNGgxMnYxMkgxMnpNMzYgMjJoMTJ2MTJIMzZ6TTI0IDIyaDEydjEySDI0ek0xMiAyMmgxMnYxMkgxMnpNMzYgMTBoMTJ2MTJIMzZ6TTI0IDEwaDEydjEySDI0ek0xMiAxMGgxMnYxMkgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Your institute is growing.<br/>Your management system should grow with it.
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Bring students, fees, payments and attendance into one simple workflow.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="https://wa.me/919355337839?text=Hi,%20I%20would%20like%20to%20book%20a%20demo%20for%20FeeSarthi." 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#128C7E] transition-colors shadow-lg flex justify-center items-center gap-2"
          >
            Book a Free Demo
          </a>
          <a 
            href="https://wa.me/919355337839?text=Hi,%20I%20have%20a%20question%20about%20FeeSarthi." 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-xl font-medium text-lg hover:bg-slate-700 transition-colors flex justify-center items-center"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
