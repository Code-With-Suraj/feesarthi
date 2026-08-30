import React from 'react';
import { HelpCircle, AlertCircle, Calendar, MessageSquare, Search } from 'lucide-react';

export default function ProblemStatement() {
  const problems = [
    {
      icon: <HelpCircle size={20} />,
      question: "Who still has pending fees?",
      context: "Fees",
      color: "bg-amber-100 text-amber-700"
    },
    {
      icon: <AlertCircle size={20} />,
      question: "Did this student actually pay last month?",
      context: "Payments",
      color: "bg-red-100 text-red-700"
    },
    {
      icon: <Calendar size={20} />,
      question: "Where is today's attendance record?",
      context: "Attendance",
      color: "bg-blue-100 text-blue-700"
    },
    {
      icon: <MessageSquare size={20} />,
      question: "Whom do I need to remind today?",
      context: "Follow-ups",
      color: "bg-purple-100 text-purple-700"
    },
    {
      icon: <Search size={20} />,
      question: "Where is this student's information?",
      context: "Student Data",
      color: "bg-emerald-100 text-emerald-700"
    }
  ];

  return (
    <section className="py-24 bg-white" id="problem">
      <div className="max-w-4xl mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          Running an institute shouldn't mean managing everything manually.
        </h2>
        <p className="text-lg text-slate-600">
          When operations are scattered across notebooks, Excel sheets, and WhatsApp, 
          simple questions become difficult to answer.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${problem.color}`}>
                  {problem.icon}
                </div>
                <span className="text-sm font-semibold tracking-wide uppercase text-slate-500">{problem.context}</span>
              </div>
              <p className="text-lg font-medium text-slate-800">
                "{problem.question}"
              </p>
            </div>
          ))}
          
          <div className="bg-indigo-900 rounded-2xl p-6 flex flex-col justify-center items-center text-center shadow-lg lg:col-span-1 md:col-span-2">
             <h3 className="text-xl font-bold text-white mb-2">Sound familiar?</h3>
             <p className="text-indigo-200 text-sm">This is exactly what happens in growing institutes every day.</p>
          </div>
        </div>
      </div>

      {/* Transition Section */}
      <div className="max-w-4xl mx-auto px-6 mt-32 text-center">
        <div className="w-16 h-1 bg-indigo-100 mx-auto mb-12 rounded-full"></div>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-400 mb-6">
          What if all of this could be managed from one place?
        </h3>
        <div className="text-4xl md:text-5xl font-extrabold text-indigo-900 tracking-tight">
          FeeSarthi <span className="text-slate-800 font-bold">— One simple system for your institute's everyday operations.</span>
        </div>
      </div>
    </section>
  );
}
