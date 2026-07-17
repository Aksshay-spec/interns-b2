import React, { useContext } from 'react';
import { CalendarDays, CalendarRange, CheckCircle2, Clock, Calendar, UserRound } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import AuthContext from '@/Context/AuthContext';

const DoctorDashboard = () => {
    
   const {user}= useContext(AuthContext)
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-10">
      
      {/* 1. Hero Section */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Good day, {user?.name}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
          You have 1 appointments scheduled for today.
        </p>
      </div>

      {/* 2. Stats Cards Grid (4 Columns on Desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        
        {/* Card 1: Today */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Today</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">1</h2>
          </div>
          <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center shrink-0">
            <CalendarDays size={24} />
          </div>
        </div>

        {/* Card 2: Upcoming */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Upcoming</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">7</h2>
          </div>
          <div className="h-12 w-12 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-400 flex items-center justify-center shrink-0">
            <CalendarRange size={24} />
          </div>
        </div>

        {/* Card 3: Completed */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Completed</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">8</h2>
          </div>
          <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center shrink-0">
            <CheckCircle2 size={24} />
          </div>
        </div>

        {/* Card 4: Pending */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2 uppercase">Pending</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">4</h2>
          </div>
          <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
        </div>

      </div>

      {/* 3. Bottom Layout: Schedule (Left) & Recent Patients (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
        
        {/* Left Side: Today's Schedule (Takes 2 columns on large screens) */}
        <div className="lg:col-span-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Today's Schedule</h3>
          
          {/* Schedule Card */}
          <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-1">Patient</p>
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Olivia Khan</h4>
              </div>
              <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 px-3 md:px-4 py-1.5 rounded-full text-xs font-semibold">
                Confirmed
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 text-sm text-slate-600 dark:text-slate-400 font-medium">
              <span className="flex items-center gap-2">
                <Calendar size={18} className="text-slate-400" /> Jul 14, 2026
              </span>
              <span className="flex items-center gap-2">
                <Clock size={18} className="text-slate-400" /> 03:00 PM
              </span>
            </div>
            
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <UserRound size={18} className="text-slate-400" /> Follow-up consultation
            </div>
          </div>
        </div>

        {/* Right Side: Recent Patients (Takes 1 column on large screens) */}
        <div className="lg:col-span-1">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Recent Patients</h3>
          
          {/* Patients List Box */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col gap-5">
            
            {/* Patient 1 */}
            <div className="flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 -mx-2 rounded-xl transition-colors">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://i.pravatar.cc/150?u=ryan" />
                <AvatarFallback>RG</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">Ryan Garcia</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">22 yrs • Male</p>
              </div>
            </div>

            {/* Patient 2 */}
            <div className="flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 -mx-2 rounded-xl transition-colors">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://i.pravatar.cc/150?u=emily" />
                <AvatarFallback>EN</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">Emily Nguyen</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">39 yrs • Female</p>
              </div>
            </div>

            {/* Patient 3 */}
            <div className="flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 -mx-2 rounded-xl transition-colors">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://i.pravatar.cc/150?u=zara" />
                <AvatarFallback>ZK</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">Zara Kim</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">55 yrs • Female</p>
              </div>
            </div>

            {/* Patient 4 */}
            <div className="flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 -mx-2 rounded-xl transition-colors">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://i.pravatar.cc/150?u=james" />
                <AvatarFallback>JW</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">James Wilson</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">28 yrs • Male</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;