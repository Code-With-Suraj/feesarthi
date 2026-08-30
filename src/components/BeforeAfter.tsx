import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export default function BeforeAfter() {
  const beforeList = [
    "Register + Excel sheets",
    "Manual WhatsApp follow-ups",
    "Scattered fee tracking",
    "Separate attendance records",
    "Difficult payment reconciliation",
    "Repeated data entry"
  ];

  const afterList = [
    "One central system",
    "Easier reminders via deep-links",
    "Clear fee status & tracking",
    "Attendance tracking integrated",
    "Digital payment history",
    "Student self-service portal"
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            The Transformation
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Before */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-wider">Before FeeSarthi</h3>
            <ul className="space-y-4">
              {beforeList.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XCircle className="text-red-400 shrink-0 mt-0.5" size={20} />
                  <span className="text-slate-600 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="bg-slate-900 p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600 rounded-full blur-3xl opacity-50"></div>
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider relative z-10">With FeeSarthi</h3>
            <ul className="space-y-4 relative z-10">
              {afterList.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={20} />
                  <span className="text-indigo-50 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
