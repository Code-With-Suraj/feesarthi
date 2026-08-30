import React from 'react';
import { CheckCircle2, AlertCircle, IndianRupee, MessageCircle, Smartphone, CalendarCheck } from 'lucide-react';

export default function DeepDives() {
  return (
    <div id="features" className="bg-white">
      
      {/* Fee Collection Section */}
      <section className="py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Know who has paid.<br/>Know who hasn't.<br/><span className="text-indigo-600">Act faster.</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Pending fees shouldn't require a daily spreadsheet check. Track assigned fees, due dates, and paid/pending status instantly.
            </p>
            <ul className="space-y-4 mb-8">
              {['Clear fee records and due dates', 'Paid and pending status at a glance', 'Payment references tracking', 'Online payment via Razorpay integration'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-inner">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="border-b border-slate-100 p-4 bg-slate-50/50 flex justify-between items-center">
                <span className="font-semibold text-slate-800">Fee Status: Class 10 Math</span>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <div className="font-medium text-slate-800">Arjun Singh</div>
                    <div className="text-xs text-slate-500">Due: 5 Sep</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-800">₹2,500</span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700 border border-amber-200">Pending</span>
                  </div>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <div className="font-medium text-slate-800">Priya Patel</div>
                    <div className="text-xs text-slate-500">Paid: 3 Sep • Ref: RZ_892K</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-800">₹2,500</span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">Paid</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Portal & Attendance Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 flex gap-6 justify-center">
            {/* Mobile Mockup */}
            <div className="w-64 bg-slate-800 p-2 rounded-[2rem] shadow-2xl relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl"></div>
              <div className="bg-slate-50 rounded-[1.5rem] h-[500px] overflow-hidden flex flex-col">
                <div className="bg-indigo-900 p-6 pb-8 text-white rounded-b-3xl">
                  <div className="text-sm opacity-80 mb-1">Welcome back,</div>
                  <div className="font-semibold text-lg">Priya Patel</div>
                </div>
                <div className="p-4 -mt-6">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4">
                    <div className="text-xs text-slate-500 mb-1">Next Fee Due</div>
                    <div className="flex justify-between items-end">
                      <div className="text-xl font-bold text-slate-800">₹2,500</div>
                      <div className="text-sm font-medium text-indigo-600">Pay Now</div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm font-medium text-slate-800">Attendance</div>
                      <div className="text-sm font-bold text-emerald-600">85%</div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full w-[85%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Give students a simple way to stay updated.
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              The Student Portal provides a dedicated view for students to self-serve their information.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <Smartphone className="text-indigo-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-lg">Student Dashboard</h4>
                  <p className="text-slate-600 mt-1">Access to pending fees, online payment via Razorpay, and payment receipts.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <CalendarCheck className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-lg">Attendance without the register hunt</h4>
                  <p className="text-slate-600 mt-1">Students can view their attendance history and percentage. Owners can track daily batch attendance easily.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Reminders Section */}
      <section className="py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Less chasing.<br/>More collecting.
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Use WhatsApp-based reminder workflows to follow up with students or parents regarding pending fees.
            </p>
            <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3 text-amber-800 text-sm mb-8">
              <AlertCircle className="shrink-0 mt-0.5" size={18} />
              <p>FeeSarthi provides manual deep-links to easily open ready-to-send messages in your WhatsApp. We don't market this as "automated API delivery", keeping things simple and transparent for you.</p>
            </div>
          </div>
          <div className="flex justify-center">
             <div className="bg-[#EFEAE2] p-4 rounded-2xl w-full max-w-sm shadow-sm border border-slate-200">
                <div className="bg-white rounded-lg p-3 shadow-sm relative max-w-[85%] ml-auto mb-2 rounded-tr-none">
                  <p className="text-[15px] text-[#111B21] leading-snug">
                    Hello Rahul, your monthly fee of ₹2,500 is due on 5 Sep. Please complete the payment.
                  </p>
                  <div className="text-[11px] text-[#667781] text-right mt-1">10:42 AM</div>
                  <div className="absolute top-0 -right-2 w-4 h-4 bg-white [clip-path:polygon(0_0,0_100%,100%_0)]"></div>
                </div>
             </div>
          </div>
        </div>
      </section>
      
      {/* Dashboard Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              See your institute at a glance.
            </h2>
            <p className="text-lg text-slate-300">
              The owner dashboard acts as your central command centre for all recent activities, active batches, and fee status.
            </p>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent z-10 pointer-events-none"></div>
            <div className="bg-slate-800 rounded-t-2xl border border-slate-700 shadow-2xl p-2 sm:p-4">
              <div className="bg-slate-50 rounded-xl overflow-hidden h-[400px] flex flex-col text-slate-800">
                {/* Dashboard wireframe */}
                <div className="h-12 bg-white border-b border-slate-200 flex items-center px-6">
                  <div className="font-semibold">FeeSarthi Dashboard</div>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-3 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                        <div className="text-sm text-slate-500">Total Students</div>
                        <div className="text-2xl font-bold">142</div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                        <div className="text-sm text-slate-500">Active Batches</div>
                        <div className="text-2xl font-bold">8</div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                        <div className="text-sm text-slate-500">Pending Fees</div>
                        <div className="text-2xl font-bold text-amber-600">₹18,500</div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-slate-100 p-4 h-48">
                      <div className="font-medium mb-4">Recent Payments</div>
                      <div className="space-y-3">
                         <div className="h-8 bg-slate-50 rounded w-full"></div>
                         <div className="h-8 bg-slate-50 rounded w-full"></div>
                         <div className="h-8 bg-slate-50 rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg shadow-sm border border-slate-100 p-4">
                    <div className="font-medium mb-4">Quick Actions</div>
                    <div className="space-y-2">
                       <div className="bg-indigo-50 text-indigo-700 text-sm font-medium p-2 rounded text-center">Add Student</div>
                       <div className="bg-indigo-50 text-indigo-700 text-sm font-medium p-2 rounded text-center">Collect Fee</div>
                       <div className="bg-indigo-50 text-indigo-700 text-sm font-medium p-2 rounded text-center">Mark Attendance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
