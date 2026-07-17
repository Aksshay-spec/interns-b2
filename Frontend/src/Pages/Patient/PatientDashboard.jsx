import React, { useContext } from 'react';
import { Button } from '../../components/ui/button';
import { CalendarClock, History, Activity, Plus, Heart, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import AuthContext from '@/Context/AuthContext';

const PatientDashboard = () => {
   const {user,setUser} = useContext(AuthContext)
  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-10">
      
      {/* 1. Hero Section (Welcome & Button) */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Hi, {user?.name} <span className="animate-bounce origin-bottom-right">👋</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
            Your health, beautifully organised.
          </p>
        </div>
        
        <Button className="bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-full px-6 py-6 text-sm font-semibold shadow-lg shadow-sky-500/30 w-full sm:w-auto">
          <Plus className="mr-2 h-5 w-5" /> Book Appointment
        </Button>
      </div>

      {/* 2. Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2">NEXT APPOINTMENT</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">2026-07-17</h2>
          </div>
          <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-sky-50 dark:bg-sky-900/30 text-sky-500 flex items-center justify-center shrink-0">
            <CalendarClock size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2">PREVIOUS APPOINTMENT</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">—</h2>
          </div>
          <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-400 flex items-center justify-center shrink-0">
            <History size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex justify-between items-center transition-all hover:shadow-md">
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-2">TOTAL VISITS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">2</h2>
          </div>
          <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center shrink-0">
            <Activity size={24} />
          </div>
        </div>
      </div>

      {/* 3. Upcoming Visit Card */}
      <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]">
        <p className="text-xs font-bold tracking-wider text-[#0ea5e9] mb-4 uppercase">UPCOMING VISIT</p>
        
        {/* Is div ko flex-col kiya hai default (mobile) ke liye, aur sm/md par row hoga */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Left Side: Doctor Details */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight">Dr. Daniel Brown</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 md:mt-2">ENT · 2026-07-17 at 02:00 PM</p>
          </div>
          
          {/* Right Side: Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <Button 
              variant="outline" 
              className="rounded-full w-full sm:w-32 md:w-auto font-semibold border-slate-200 dark:border-slate-700 bg-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 h-12 px-6"
            >
              Reschedule
            </Button>
            <Button 
              className="rounded-full w-full sm:w-32 md:w-auto bg-[#0ea5e9] hover:bg-sky-600 text-white font-semibold shadow-md shadow-sky-500/20 h-12 px-6"
            >
              Cancel
            </Button>
          </div>

        </div>
      </div>

      {/* 4. Bottom Grid (Recent Visits & Favourite Doctors) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
        
        {/* Recent Visits Section */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Recent Visits</h3>
          <div className="bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 flex items-center justify-center h-[200px]">
            <p className="text-slate-500 dark:text-slate-400 text-sm">No previous visits yet.</p>
          </div>
        </div>

        {/* Favourite Doctors Section */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Favourite Doctors</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Fav Doctor 1 */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] relative cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all">
              <Heart className="absolute top-4 right-4 text-red-500 fill-red-500 w-5 h-5" />
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-12 w-12 border border-slate-100 dark:border-slate-700">
                  <AvatarImage src="https://i.pravatar.cc/150?u=ethan" />
                  <AvatarFallback>EK</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white leading-tight">Dr. Ethan Kim</h4>
                  <p className="text-[#0ea5e9] text-xs font-medium mt-0.5">Dermatologist</p>
                  <p className="text-slate-400 text-[10px] flex items-center gap-1 mt-1">
                    <MapPin size={10} /> Cityline Medical
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800/50 text-[10px] text-slate-400">
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs">8y</span>Exp</div>
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs">₹600</span>Fee</div>
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs flex items-center justify-center gap-0.5">4.9 <span className="text-amber-400">★</span></span>Rating</div>
              </div>
            </div>

            {/* Fav Doctor 2 */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] relative cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all">
              <Heart className="absolute top-4 right-4 text-red-500 fill-red-500 w-5 h-5" />
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-12 w-12 border border-slate-100 dark:border-slate-700">
                  <AvatarImage src="https://i.pravatar.cc/150?u=nora" />
                  <AvatarFallback>NK</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white leading-tight">Dr. Nora Kim</h4>
                  <p className="text-[#0ea5e9] text-xs font-medium mt-0.5">Cardiologist</p>
                  <p className="text-slate-400 text-[10px] flex items-center gap-1 mt-1">
                    <MapPin size={10} /> Cityline Medical
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800/50 text-[10px] text-slate-400">
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs">12y</span>Exp</div>
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs">₹800</span>Fee</div>
                <div className="text-center"><span className="block font-bold text-slate-700 dark:text-slate-300 text-xs flex items-center justify-center gap-0.5">4.8 <span className="text-amber-400">★</span></span>Rating</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default PatientDashboard;