import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="py-24 bg-slate-50" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Simple pricing. Full access. No complicated plans.
          </h2>
          <p className="text-lg text-slate-600">
            Choose the FeeSarthi software plan that fits your institute. Activate your license instantly and keep your institute management running without interruption.
          </p>
        </div>
        
        {/* Trial Banner */}
        <div className="max-w-2xl mx-auto mb-12 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center">
           <h3 className="text-lg font-bold text-indigo-900 mb-2">Book a demo to see FeeSarthi in action</h3>
           <p className="text-indigo-700 text-sm mb-4">Explore student management, batches, fees, payments, attendance and other core workflows live.</p>
           <a 
             href="https://wa.me/919355337839?text=Hi,%20I%20would%20like%20to%20book%20a%20demo%20for%20FeeSarthi."
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#128C7E] transition-colors shadow-sm"
           >
             Book Demo via WhatsApp
           </a>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 items-start">
          
          {/* Monthly */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col h-full">
            <div className="text-xs font-bold tracking-wide uppercase text-slate-500 mb-2">Flexible</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Monthly Plan</h3>
            <p className="text-sm text-slate-500 mb-6 pb-6 border-b border-slate-100">Flexible month-to-month license • 30 Days</p>
            
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-slate-900">₹699</span>
              <span className="text-slate-500 font-medium"> / month</span>
            </div>
            <p className="text-sm text-slate-500 mb-8">Billed monthly. Cancel anytime.</p>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" /> Full access to Student Management & Batches
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" /> Instant WhatsApp Fee Reminder Deep-links
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" /> Owner Razorpay Fee Collection Integration
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" /> Student Self-Attendance Portal
              </li>
            </ul>
            
            <a 
              href="https://wa.me/919355337839?text=Hi,%20I%20am%20interested%20in%20the%20Monthly%20plan%20for%20FeeSarthi."
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center w-full py-3.5 px-4 bg-slate-100 text-slate-800 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
            >
              Get Started via WhatsApp
            </a>
          </div>

          {/* Yearly */}
          <div className="bg-slate-900 rounded-3xl p-8 shadow-xl flex flex-col h-full relative overflow-hidden transform md:-translate-y-4">
            <div className="absolute top-0 right-0 bg-amber-400 text-amber-900 text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-bl-lg uppercase">Best Value</div>
            
            <div className="text-xs font-bold tracking-wide uppercase text-indigo-300 mb-2 mt-2">Best Value — Save ₹1,389/yr</div>
            <h3 className="text-2xl font-bold text-white mb-2">Yearly Plan</h3>
            <p className="text-sm text-indigo-200 mb-6 pb-6 border-b border-indigo-800">365 days of full access • 1 Year</p>
            
            <div className="mb-2">
              <span className="text-5xl font-extrabold text-white">₹6,999</span>
              <span className="text-indigo-300 font-medium"> / year</span>
            </div>
            <div className="text-sm font-medium text-amber-400 mb-2">Equivalent to ~₹583/month</div>
            <p className="text-xs text-indigo-300 mb-8 bg-indigo-800/50 inline-block px-3 py-1 rounded-full">≈ 2 months' worth of savings compared with monthly billing</p>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-sm text-white">
                <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" /> All Monthly Features included
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" /> Priority Developer Support
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" /> Guaranteed Price Lock for 1 Year
              </li>
              <li className="flex items-start gap-3 text-sm text-white">
                <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" /> Tamper-resistant server verification
              </li>
            </ul>
            
            <a 
              href="https://wa.me/919355337839?text=Hi,%20I%20am%20interested%20in%20the%20Yearly%20plan%20for%20FeeSarthi."
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center w-full py-3.5 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors shadow-lg"
            >
              Get Started via WhatsApp
            </a>
            <p className="text-center text-[11px] text-indigo-300 mt-3 opacity-80">Secure online subscription payment</p>
          </div>
          
        </div>

        {/* Comparison Table */}
        <div className="max-w-3xl mx-auto mb-16 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-sm">
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-slate-50 border-b border-slate-200">
                   <th className="p-4 font-semibold text-slate-700">Feature</th>
                   <th className="p-4 font-semibold text-slate-700 text-center">Monthly</th>
                   <th className="p-4 font-bold text-indigo-900 text-center bg-indigo-50/50">Yearly</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 <tr><td className="p-4 text-slate-600">Access</td><td className="p-4 text-center text-slate-600">30 Days</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">365 Days</td></tr>
                 <tr><td className="p-4 text-slate-600">Price</td><td className="p-4 text-center text-slate-600">₹699/month</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">₹6,999/year</td></tr>
                 <tr><td className="p-4 text-slate-600">Effective monthly cost</td><td className="p-4 text-center text-slate-600">₹699</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">~₹583</td></tr>
                 <tr><td className="p-4 text-slate-600">Annual saving</td><td className="p-4 text-center text-slate-400">—</td><td className="p-4 text-center text-emerald-600 bg-indigo-50/20 font-bold">₹1,389</td></tr>
                 <tr><td className="p-4 text-slate-600">Student & Batch Management</td><td className="p-4 text-center text-slate-600">✓</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">WhatsApp Fee Reminders</td><td className="p-4 text-center text-slate-600">✓</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">Razorpay Fee Collection</td><td className="p-4 text-center text-slate-600">✓</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">Student Self-Attendance</td><td className="p-4 text-center text-slate-600">✓</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">Priority Developer Support</td><td className="p-4 text-center text-slate-400">—</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">Price Lock</td><td className="p-4 text-center text-slate-400">—</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
                 <tr><td className="p-4 text-slate-600">Server License Verification</td><td className="p-4 text-center text-slate-400">—</td><td className="p-4 text-center text-slate-900 bg-indigo-50/20 font-medium">✓</td></tr>
               </tbody>
             </table>
           </div>
        </div>
        
        {/* Trust Badge */}
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
           <ShieldCheck size={32} className="text-indigo-900 mb-3" />
           <h4 className="font-bold text-slate-900 mb-1">Secure software licensing</h4>
           <p className="text-sm text-slate-600 mb-4 text-center">FeeSarthi subscriptions are activated and verified through the software's licensing system.</p>
           <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
             <span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500"/> Instant plan activation</span>
             <span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500"/> Server-side license verification</span>
             <span className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500"/> Access continues until plan expires</span>
           </div>
        </div>

      </div>
    </section>
  );
}
