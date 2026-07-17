import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { Clock, CalendarDays, Save, CheckCircle2 } from "lucide-react";
import api from "../../Api/api"; // Aapka axios instance

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DoctorSchedule = () => {
  // Hook Form Setup
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      schedule: DAYS_OF_WEEK.reduce((acc, day) => {
        acc[day] = {
          isOff: day === "Sunday", // Sunday default off
          morning: { active: day !== "Sunday", start: "09:00", end: "13:00" },
          evening: { active: day !== "Sunday" && day !== "Saturday", start: "17:00", end: "21:00" }
        };
        return acc;
      }, {})
    }
  });

  const watchSchedule = watch("schedule");

  const mutation = useMutation({
    mutationFn: async (data) => {
      // Backend API ko updated schedule bhejna
      const response = await api.patch("/api/doctors/update-Schedule", data);
      return response.data;
    },
    onSuccess: () => alert("Schedule updated successfully!"),
    onError: () => alert("Failed to update schedule."),
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <CalendarDays className="text-[#0ea5e9]" /> Manage Schedule
        </h1>
        <p className="text-slate-500 mt-2">Set your custom working hours and shifts for the week.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <form onSubmit={handleSubmit(onSubmit)}>
          
          <div className="divide-y divide-slate-100">
            {DAYS_OF_WEEK.map((day) => {
              const isOff = watchSchedule[day]?.isOff;
              const isMornActive = watchSchedule[day]?.morning?.active;
              const isEveActive = watchSchedule[day]?.evening?.active;

              return (
                <div key={day} className={`p-6 transition-colors ${isOff ? 'bg-slate-50/50' : 'bg-white hover:bg-slate-50'}`}>
                  <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                    
                    {/* Day & Master Toggle */}
                    <div className="w-48 flex items-center justify-between lg:justify-start gap-4">
                      <span className={`text-lg font-bold ${isOff ? 'text-slate-400' : 'text-slate-800'}`}>{day}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" {...register(`schedule.${day}.isOff`)} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-400"></div>
                      </label>
                      {isOff && <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-1 rounded-md">OFF</span>}
                    </div>

                    {/* Time Inputs (Hidden if Off) */}
                    {!isOff && (
                      <div className="flex-1 flex flex-col sm:flex-row gap-6 w-full">
                        
                        {/* Morning Shift */}
                        <div className={`flex-1 border rounded-2xl p-4 transition-all ${isMornActive ? 'border-[#0ea5e9]/30 bg-[#0ea5e9]/5' : 'border-slate-200 bg-white opacity-60'}`}>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-bold text-slate-700 flex items-center gap-2"><Clock size={16}/> Shift 1</span>
                            <input type="checkbox" className="w-4 h-4 text-[#0ea5e9] rounded focus:ring-[#0ea5e9]" {...register(`schedule.${day}.morning.active`)} />
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="time" disabled={!isMornActive} className="w-full text-sm p-2 border border-slate-200 rounded-lg outline-none focus:border-[#0ea5e9] disabled:bg-slate-100" {...register(`schedule.${day}.morning.start`)} />
                            <span className="text-slate-400 text-sm">to</span>
                            <input type="time" disabled={!isMornActive} className="w-full text-sm p-2 border border-slate-200 rounded-lg outline-none focus:border-[#0ea5e9] disabled:bg-slate-100" {...register(`schedule.${day}.morning.end`)} />
                          </div>
                        </div>

                        {/* Evening Shift */}
                        <div className={`flex-1 border rounded-2xl p-4 transition-all ${isEveActive ? 'border-[#0ea5e9]/30 bg-[#0ea5e9]/5' : 'border-slate-200 bg-white opacity-60'}`}>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-bold text-slate-700 flex items-center gap-2"><Clock size={16}/> Shift 2</span>
                            <input type="checkbox" className="w-4 h-4 text-[#0ea5e9] rounded focus:ring-[#0ea5e9]" {...register(`schedule.${day}.evening.active`)} />
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="time" disabled={!isEveActive} className="w-full text-sm p-2 border border-slate-200 rounded-lg outline-none focus:border-[#0ea5e9] disabled:bg-slate-100" {...register(`schedule.${day}.evening.start`)} />
                            <span className="text-slate-400 text-sm">to</span>
                            <input type="time" disabled={!isEveActive} className="w-full text-sm p-2 border border-slate-200 rounded-lg outline-none focus:border-[#0ea5e9] disabled:bg-slate-100" {...register(`schedule.${day}.evening.end`)} />
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button type="submit" disabled={mutation.isPending} className="bg-[#0ea5e9] hover:bg-sky-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-sky-500/20 transition-all">
              {mutation.isPending ? "Saving..." : <><Save size={18}/> Save Schedule</>}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default DoctorSchedule;