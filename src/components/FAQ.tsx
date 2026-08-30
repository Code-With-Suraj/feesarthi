import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: "Is FeeSarthi difficult to use?",
      a: "No. The interface is designed for everyday institute operations without requiring technical expertise. It's simple and intuitive."
    },
    {
      q: "Can students access their fee details?",
      a: "Yes, the Student Portal provides access to applicable fees and payment history directly to the students."
    },
    {
      q: "Can I track attendance?",
      a: "Yes, the product includes batch attendance logging and student attendance status tracking."
    },
    {
      q: "Can students pay fees online?",
      a: "The current Student Portal supports online payment through Razorpay."
    },
    {
      q: "Can I send fee reminders through WhatsApp?",
      a: "The product supports WhatsApp-based reminder workflows via convenient manual deep-links that open ready-to-send messages in your WhatsApp application."
    },
    {
      q: "Is my institute's data shared with other institutes?",
      a: "No. The product architecture is designed around isolated deployment/data environments for your institute."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border rounded-2xl overflow-hidden transition-colors ${openIdx === idx ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-white hover:border-slate-300'}`}
            >
              <button 
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-semibold text-slate-900">{faq.q}</span>
                {openIdx === idx ? <ChevronUp size={20} className="text-indigo-600 shrink-0" /> : <ChevronDown size={20} className="text-slate-400 shrink-0" />}
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-4 text-slate-600 leading-relaxed text-sm">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
