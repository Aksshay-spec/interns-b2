import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Check, Download, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";

const BookingSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Review page se bheja gaya data
  const localData = location.state?.localData; // Jisme doctor, date, time ki details hain
  const apiData = location.state?.confirmedData; // Jo backend API ne return kiya hai (e.g., real ID)

  useEffect(() => {
    // Agar direct is page par aaye hain, toh wapas bhej do
    if (!localData) navigate("/patient/dashboard");
  }, [localData, navigate]);

  const displayDate = localData?.selectedDate 
    ? new Date(localData.selectedDate).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" }) 
    : "";

  return (
    <div className="max-w-3xl mx-auto mt-8 mb-10 px-4 flex flex-col items-center">
      
      {/* Toast-like Success Message */}
      <div className="bg-amber-50 text-amber-600 px-6 py-3 rounded-full flex items-center gap-2 font-semibold text-sm mb-8 animate-in slide-in-from-top-4">
        <div className="bg-amber-500 text-white rounded-full p-0.5"><Check size={14} /></div>
        Appointment request sent!
      </div>

      {/* Main Ticket Card */}
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] border border-slate-100 w-full animate-in zoom-in-95 duration-500 text-center">
        
        {/* Big Check Icon */}
        <div className="w-16 h-16 bg-[#0ea5e9] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-sky-500/30">
          <Check className="text-white w-8 h-8" />
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mb-2">Request Submitted!</h2>
        <p className="text-slate-500 mb-10 text-sm md:text-base">
          Your appointment request has been sent to the doctor. You will receive a notification once it is confirmed.
        </p>

        {/* Ticket Details */}
        <div className="text-left divide-y divide-slate-100 border-t border-b border-slate-100 mb-10">
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Appointment ID</span>
            {/* Backend se aayi asli ID ya fir fallback random ID */}
            <span className="font-semibold text-slate-900 tracking-wide">
              {apiData?.id || `a-${Math.floor(Math.random() * 10000000000)}`}
            </span>
          </div>
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Doctor</span>
            {/* Dynamic Doctor Name */}
            <span className="font-semibold text-slate-900">
              {localData?.doctor?.user?.name || "Doctor Name"}
            </span>
          </div>
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Specialization</span>
            {/* Dynamic Specialization */}
            <span className="font-semibold text-slate-900">
              {localData?.doctor?.specialization || "Specialization"}
            </span>
          </div>
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Date</span>
            <span className="font-semibold text-slate-900">{displayDate}</span>
          </div>
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Time</span>
            <span className="font-semibold text-slate-900">{localData?.time}</span>
          </div>
          
          <div className="py-4 flex justify-between items-center text-sm">
            <span className="text-slate-500">Status</span>
            <span className="bg-amber-100 text-amber-600 px-3 py-1 rounded-full text-xs font-bold">Pending Approval</span>
          </div>
          
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button className="w-full sm:w-auto bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-full px-6 h-11 font-semibold shadow-md shadow-sky-500/20">
            <Download className="w-4 h-4 mr-2" /> Download Appointment Slip
          </Button>
          <Button 
            variant="outline" 
            onClick={() => navigate("/patient/dashboard")}
            className="w-full sm:w-auto rounded-full px-6 h-11 font-semibold border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <CalendarIcon className="w-4 h-4 mr-2" /> Go to dashboard
          </Button>
        </div>

      </div>
    </div>
  );
};

export default BookingSuccess;