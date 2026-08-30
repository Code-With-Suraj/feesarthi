import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Add Your Students",
      desc: "Create your student and batch records in the dashboard."
    },
    {
      num: "02",
      title: "Manage Fees",
      desc: "Assign fees and track pending payments easily."
    },
    {
      num: "03",
      title: "Track Daily Operations",
      desc: "Manage attendance, log payments and send reminders."
    },
    {
      num: "04",
      title: "Let Students Stay Updated",
      desc: "Students can check fees, payment history and attendance through their portal."
    }
  ];

  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            How it works
          </h2>
          <p className="text-lg text-slate-600">
            A simple, intuitive process to get your institute organized.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {idx !== steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-1/2 w-full h-[2px] bg-slate-100"></div>
              )}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-900 font-bold flex items-center justify-center border-4 border-white shadow-sm mb-6">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
