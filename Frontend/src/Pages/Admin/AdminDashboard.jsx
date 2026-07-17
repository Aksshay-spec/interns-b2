import React, { useContext } from 'react';
import { Stethoscope, Users, CalendarRange, CalendarClock } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line 
} from 'recharts';

import AuthContext from '@/Context/AuthContext';

// --- DUMMY DATA FOR CHARTS ---
const monthlyData = [
  { name: 'Jan', appointments: 40 },
  { name: 'Feb', appointments: 60 },
  { name: 'Mar', appointments: 50 },
  { name: 'Apr', appointments: 90 },
  { name: 'May', appointments: 130 },
  { name: 'Jun', appointments: 120 },
];

const growthData = [
  { name: 'J', patients: 30 },
  { name: 'F', patients: 40 },
  { name: 'M', patients: 65 },
  { name: 'A', patients: 55 },
  { name: 'M', patients: 80 },
  { name: 'J', patients: 75 },
  { name: 'J', patients: 100 },
  { name: 'A', patients: 95 },
];

const AdminDashboard = () => {

   const {user,setUser} = useContext(AuthContext)
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-10">
      
      {/* 1. Hero Section */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Welcome back, {user?.name} 👋
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
          Here's what's happening across your network today.
        </p>
      </div>

      {/* 2. Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        
        {/* Card 1: Total Doctors */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Total Doctors</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">20</h2>
            <p className="text-xs font-semibold text-emerald-500">+2 this month</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center shrink-0">
            <Stethoscope size={24} />
          </div>
        </div>

        {/* Card 2: Total Patients */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Total Patients</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">100</h2>
            <p className="text-xs font-semibold text-emerald-500">+18 this week</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
        </div>

        {/* Card 3: Total Appointments */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Total Appointments</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">300</h2>
            <p className="text-xs font-semibold text-emerald-500">+5% MoM</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-400 flex items-center justify-center shrink-0">
            <CalendarRange size={24} />
          </div>
        </div>

        {/* Card 4: Today's Appointments */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Today's Appointments</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">4</h2>
            <p className="text-xs font-semibold text-emerald-500">Live</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0">
            <CalendarClock size={24} />
          </div>
        </div>

      </div>

      {/* 3. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        
        {/* Left Chart: Monthly Appointments (Area Chart) */}
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] lg:col-span-2">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Monthly Appointments</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last 6 months</p>
          </div>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAppts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }}
                />
                <Area type="monotone" dataKey="appointments" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorAppts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart: Patient Growth (Line Chart) */}
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] lg:col-span-1">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Patient Growth</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last 12 months</p>
          </div>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }}
                />
                <Line type="monotone" dataKey="patients" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 3, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;