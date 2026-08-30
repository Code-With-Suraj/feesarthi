import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  IndianRupee, 
  Users, 
  Bell, 
  CalendarCheck, 
  CheckCircle2, 
  MessageCircle,
  Search,
  Filter
} from 'lucide-react';

export default function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [remindedStudents, setRemindedStudents] = useState<Record<string, boolean>>({});
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});

  const handleRemind = (id: string) => {
    setRemindedStudents(prev => ({ ...prev, [id]: true }));
    // Reset after 3 seconds to make it interactive again
    setTimeout(() => {
      setRemindedStudents(prev => ({ ...prev, [id]: false }));
    }, 3000);
  };

  const toggleAttendance = (id: string) => {
    setAttendance(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="interactive-demo" className="py-24 bg-slate-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Experience the simplicity yourself
          </h2>
          <p className="text-lg text-slate-600">
            Click through the interactive demo below to see how easy it is to manage your institute's daily operations.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[600px] w-full">
          {/* Browser Header */}
          <div className="h-12 bg-slate-50 border-b border-slate-200 flex items-center px-4 justify-between">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            </div>
            <div className="bg-white border border-slate-200 rounded-md px-4 py-1 text-xs font-medium text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              app.feesarthi.com/admin
            </div>
            <div className="w-12"></div>
          </div>

          {/* App Body */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 border-r border-slate-100 bg-slate-50/50 p-4 flex flex-col gap-2 overflow-y-auto">
              <div className="mb-6 px-3">
                <div className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2">Main Menu</div>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <LayoutDashboard size={18} /> Dashboard
                </button>
                <button 
                  onClick={() => setActiveTab('fees')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'fees' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <IndianRupee size={18} /> Fee Management
                </button>
                <button 
                  onClick={() => setActiveTab('attendance')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'attendance' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <CalendarCheck size={18} /> Attendance
                </button>
                <button 
                  onClick={() => setActiveTab('students')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'students' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Users size={18} /> Students & Batches
                </button>
              </div>

              <div className="mt-auto px-3">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                  <div className="text-xs font-bold text-indigo-900 mb-1">Need real access?</div>
                  <div className="text-xs text-indigo-700 mb-3">Get a full demo for your institute.</div>
                  <a 
                    href="https://wa.me/919355337839" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-center w-full bg-[#25D366] text-white py-2 rounded-lg text-xs font-bold hover:bg-[#128C7E] transition-colors"
                  >
                    Contact on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-white p-8 overflow-y-auto">
              
              {/* DASHBOARD TAB */}
              {activeTab === 'dashboard' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Institute Overview</h3>
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
                      <div className="text-xs opacity-80 uppercase tracking-wider mb-2 font-semibold">Total Active Students</div>
                      <div className="text-4xl font-extrabold">342</div>
                      <div className="text-sm opacity-90 mt-2">+12 this month</div>
                    </div>
                    <div className="bg-amber-500 p-6 rounded-2xl text-white shadow-lg shadow-amber-500/20">
                      <div className="text-xs opacity-80 uppercase tracking-wider mb-2 font-semibold">Total Pending Fees</div>
                      <div className="text-4xl font-extrabold">₹45,000</div>
                      <div className="text-sm opacity-90 mt-2">Across 24 students</div>
                    </div>
                    <div className="bg-emerald-500 p-6 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                      <div className="text-xs opacity-80 uppercase tracking-wider mb-2 font-semibold">Collected This Month</div>
                      <div className="text-4xl font-extrabold">₹1,88,200</div>
                      <div className="text-sm opacity-90 mt-2">82% collection rate</div>
                    </div>
                  </div>
                  
                  <div className="border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <div className="font-bold text-slate-700">Recent Transactions</div>
                      <button className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {[
                        { name: "Rahul Sharma", batch: "NEET Droppers", amount: "₹4,500", time: "10 mins ago" },
                        { name: "Priya Patel", batch: "Class 10 Math", amount: "₹2,000", time: "2 hours ago" },
                        { name: "Amit Kumar", batch: "JEE Mains", amount: "₹5,500", time: "5 hours ago" }
                      ].map((t, i) => (
                        <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                              <CheckCircle2 size={20} />
                            </div>
                            <div>
                              <div className="font-semibold text-slate-800">{t.name}</div>
                              <div className="text-xs text-slate-500">{t.batch} • Paid via Razorpay</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-slate-800">{t.amount}</div>
                            <div className="text-xs text-slate-400">{t.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* FEES TAB */}
              {activeTab === 'fees' && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">Fee Management</h3>
                    <div className="flex gap-3">
                      <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
                        <Search size={16} className="text-slate-400" />
                        <input type="text" placeholder="Search student..." className="bg-transparent border-none outline-none text-sm w-32" />
                      </div>
                      <button className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg text-sm font-medium text-slate-600">
                        <Filter size={16} /> Pending Only
                      </button>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Student Name</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Batch</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount Due</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { id: '1', name: "Karan Mehra", batch: "Class 12 Physics", amount: "₹3,000", due: "2 days ago", status: "pending" },
                          { id: '2', name: "Sneha Gupta", batch: "NEET Target", amount: "₹5,000", due: "Today", status: "pending" },
                          { id: '3', name: "Vikram Singh", batch: "Class 10 Science", amount: "₹2,500", due: "5 Sep", status: "paid" },
                          { id: '4', name: "Aditi Rao", batch: "Class 12 Physics", amount: "₹3,000", due: "Overdue", status: "pending" }
                        ].map((student) => (
                          <tr key={student.id} className="hover:bg-slate-50">
                            <td className="px-6 py-4">
                              <div className="font-semibold text-slate-800">{student.name}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">{student.batch}</td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-slate-800">{student.amount}</div>
                              <div className="text-xs text-slate-500">Due: {student.due}</div>
                            </td>
                            <td className="px-6 py-4">
                              {student.status === 'pending' ? (
                                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">Pending</span>
                              ) : (
                                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">Paid</span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-right">
                              {student.status === 'pending' && (
                                <button 
                                  onClick={() => handleRemind(student.id)}
                                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                    remindedStudents[student.id] 
                                      ? 'bg-emerald-100 text-emerald-700' 
                                      : 'bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20'
                                  }`}
                                >
                                  {remindedStudents[student.id] ? (
                                    <><CheckCircle2 size={14} /> Sent!</>
                                  ) : (
                                    <><MessageCircle size={14} /> WhatsApp</>
                                  )}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ATTENDANCE TAB */}
              {activeTab === 'attendance' && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">Mark Attendance</h3>
                    <div className="bg-slate-100 px-4 py-2 rounded-lg font-bold text-slate-700 flex items-center gap-2">
                      <CalendarCheck size={18} /> Today, 29 Aug
                    </div>
                  </div>

                  <div className="mb-6 flex gap-2">
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">Class 10 Science</button>
                    <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50">Class 12 Physics</button>
                    <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50">NEET Target</button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { id: 'a1', name: "Ravi Kumar", roll: "101" },
                      { id: 'a2', name: "Pooja Singh", roll: "102" },
                      { id: 'a3', name: "Amit Verma", roll: "103" },
                      { id: 'a4', name: "Neha Sharma", roll: "104" },
                      { id: 'a5', name: "Vikram Das", roll: "105" },
                      { id: 'a6', name: "Anjali Gupta", roll: "106" },
                    ].map(student => (
                      <div 
                        key={student.id} 
                        onClick={() => toggleAttendance(student.id)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                          attendance[student.id] !== false 
                            ? 'bg-emerald-50 border-emerald-500' 
                            : 'bg-red-50 border-red-300 opacity-70'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            attendance[student.id] !== false ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'
                          }`}>
                            {student.roll}
                          </div>
                          <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            attendance[student.id] !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {attendance[student.id] !== false ? 'Present' : 'Absent'}
                          </div>
                        </div>
                        <div className="font-bold text-slate-800">{student.name}</div>
                        <div className="text-xs text-slate-500 mt-1">Tap to mark {attendance[student.id] !== false ? 'absent' : 'present'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* STUDENTS TAB */}
              {activeTab === 'students' && (
                <div className="animate-in fade-in duration-300 flex flex-col items-center justify-center h-full text-center p-12">
                   <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-6">
                     <Users size={40} />
                   </div>
                   <h3 className="text-2xl font-bold text-slate-800 mb-4">Student & Batch Directory</h3>
                   <p className="text-slate-600 mb-8 max-w-md">
                     Manage all your student profiles, historical records, batch assignments, and parental contact information here.
                   </p>
                   <a 
                    href="https://wa.me/919355337839?text=Hi,%20I%20want%20to%20see%20how%20student%20management%20works%20in%20FeeSarthi." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#128C7E] transition-colors"
                  >
                    Request Full Demo
                  </a>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
