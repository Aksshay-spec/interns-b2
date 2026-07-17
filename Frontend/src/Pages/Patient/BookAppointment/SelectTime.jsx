import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../../../components/ui/button";

const SelectTime = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Pichle page se Data catch karna
  const doctorId = location.state?.doctorId;
  const selectedDateString = location.state?.selectedDate;
  const doctorDetails = location.state?.doctor; // 👈 Doctor ka poora data yahan hai
  
  const [selectedTime, setSelectedTime] = useState(null);
  const [formattedDate, setFormattedDate] = useState("");
  const [dayName, setDayName] = useState(""); // 👈 Naya state: Din ka naam (Monday, Tuesday)

  // Validation aur Date Formatting
  useEffect(() => {
    if (!doctorId || !selectedDateString) {
      navigate("/patient/book");
    } else {
      const dateObj = new Date(selectedDateString);
      const formatted = dateObj.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      });
      setFormattedDate(formatted);
      
      // Din ka naam nikalna (ex: "Monday")
      setDayName(dateObj.toLocaleDateString("en-US", { weekday: "long" }));
    }
  }, [doctorId, selectedDateString, navigate]);

  // --- DYNAMIC SLOTS LOGIC SHURU ---

  // Helper Function: Exact start aur end time se 30-min ke slots banana
  const generateSlots = (startStr, endStr) => {
    if (!startStr || !endStr) return [];
    
    let slots = [];
    let [startH, startM] = startStr.split(':').map(Number);
    let [endH, endM] = endStr.split(':').map(Number);

    let current = new Date();
    current.setHours(startH, startM, 0);
    
    let end = new Date();
    end.setHours(endH, endM, 0);

    while (current < end) {
      // Time ko 12-hour AM/PM format mein convert karna
      let timeString = current.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      slots.push(timeString);
      
      // 30 minute add karna next slot ke liye
      current.setMinutes(current.getMinutes() + 30);
    }
    return slots;
  };

  const doctorSchedule = doctorDetails?.schedule || {}; 
  const daySchedule = doctorSchedule[dayName] || { isOff: false, morning: {active: true, start: "09:00", end: "13:00"} };
  
  let dynamicTimeSlots = [];

  // Check agar din off nahi hai
  if (!daySchedule.isOff) {
    // Agar morning shift active hai, uske slots generate karo
    if (daySchedule.morning?.active) {
      dynamicTimeSlots = [...dynamicTimeSlots, ...generateSlots(daySchedule.morning.start, daySchedule.morning.end)];
    }
    // Agar evening shift active hai, uske slots generate karo
    if (daySchedule.evening?.active) {
      dynamicTimeSlots = [...dynamicTimeSlots, ...generateSlots(daySchedule.evening.start, daySchedule.evening.end)];
    }
  }

  // --- DYNAMIC SLOTS LOGIC KHATAM ---

  const handleContinue = () => {
    if (selectedTime) {
      navigate("/patient/book/details", { 
        state: { 
          ...location.state, // Pichla data (Doctor + Date) yahan se aage jayega
          time: selectedTime 
        } 
      });
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto mt-8 mb-10 px-4">
      
      {/* Container matching the clean aesthetic */}
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col min-h-[450px]">
        
        {/* Header Section */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Pick a time slot</h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Available slots for <span className="font-semibold text-slate-700">{formattedDate}</span>.
          </p>
        </div>

        {/* Time Slots Grid (Dynamically Rendered) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-10">
          
          {dynamicTimeSlots.length > 0 ? (
            dynamicTimeSlots.map((time, index) => {
              const isSelected = selectedTime === time;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2.5 px-4 rounded-full border text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? "border-[#0ea5e9] bg-[#0ea5e9]/10 text-[#0ea5e9] shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {time}
                </button>
              );
            })
          ) : (
            // Agar aaj doctor ki chhutti ("Off") hai toh yeh message dikhayega
            <div className="col-span-full py-10 text-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-3xl mb-2 block">😴</span>
              <p className="font-semibold text-slate-700">Doctor is on leave this day.</p>
              <p className="text-sm mt-1">Please go back and select another date.</p>
            </div>
          )}

        </div>

        {/* Footer Actions (Back & Continue) */}
        <div className="flex justify-between items-center pt-6 mt-auto border-t border-slate-50">
          <Button 
            variant="ghost" 
            className="text-slate-700 hover:bg-slate-100 rounded-full px-6 font-semibold"
            onClick={() => navigate(-1)} // Pichle page (Calendar) par le jayega
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          
          <Button 
            disabled={!selectedTime}
            className={`rounded-full px-8 h-11 font-semibold transition-all ${
              selectedTime 
                ? "bg-[#0ea5e9] hover:bg-sky-600 text-white shadow-md shadow-sky-500/20" 
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
            onClick={handleContinue}
          >
            Continue <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

      </div>
    </div>
  );
};

export default SelectTime;