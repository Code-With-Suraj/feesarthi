import React from 'react';
import { Users, LayoutGrid, IndianRupee, CreditCard, CalendarCheck, MessageCircle, Laptop } from 'lucide-react';

export default function ProductExperience() {
  const modules = [
    {
      icon: <Users size={24} />,
      title: "Student Management",
      description: "Keep student information organized and accessible.",
      color: "text-blue-600 bg-blue-50"
    },
    {
      icon: <LayoutGrid size={24} />,
      title: "Batch Management",
      description: "Manage batches and student groups from one place.",
      color: "text-indigo-600 bg-indigo-50"
    },
    {
      icon: <IndianRupee size={24} />,
      title: "Fee Management",
      description: "Track assigned fees, pending fees and due dates.",
      color: "text-amber-600 bg-amber-50"
    },
    {
      icon: <CreditCard size={24} />,
      title: "Payment Tracking",
      description: "Keep a clear record of payments and transaction references.",
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      icon: <CalendarCheck size={24} />,
      title: "Attendance",
      description: "Track daily attendance and monitor student participation.",
      color: "text-purple-600 bg-purple-50"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "WhatsApp Reminders",
      description: "Make fee follow-ups easier with ready-to-send WhatsApp communication.",
      color: "text-green-600 bg-green-50"
    },
    {
      icon: <Laptop size={24} />,
      title: "Student Portal",
      description: "Give students access to their fees, receipts and attendance information.",
      color: "text-slate-700 bg-slate-100"
    }
  ];

  return (
    <section className="py-24 bg-slate-50" id="product">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Everything you need to run your institute
          </h2>
          <p className="text-lg text-slate-600">
            FeeSarthi brings essential institute operations together instead of forcing you to manage multiple disconnected tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {modules.map((mod, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${mod.color}`}>
                {mod.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{mod.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{mod.description}</p>
            </div>
          ))}
          
          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex flex-col justify-center items-start">
             <h3 className="text-lg font-bold text-indigo-900 mb-2">Designed for Simplicity</h3>
             <p className="text-indigo-700 leading-relaxed text-sm mb-4">Built so that you don't need technical expertise to manage your operations.</p>
             <a href="#how-it-works" className="text-indigo-600 font-semibold text-sm hover:text-indigo-800 flex items-center gap-1">
               See the workflow &rarr;
             </a>
          </div>
        </div>
      </div>
    </section>
  );
}
