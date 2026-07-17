import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Calendar } from "../../../components/ui/calendar"; // Ensure path is correct

const SelectDate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Pichle page (BookAppointment) se aayi hui state ko catch karna
  const doctorId = location.state?.doctorId;
  
  const [date, setDate] = useState(null);

  // Agar galti se koi direct is page par aa jaye bina doctor select kiye, toh use wapas bhej do
  React.useEffect(() => {
    if (!doctorId) {
      navigate("/patient/book");
    }
  }, [doctorId, navigate]);

const handleContinue = () => {
    if (date) {
      navigate("/patient/book/time", { 
        state: { 
          ...location.state, // Pichla data (Doctor details) yahan se aage jayega
          selectedDate: date.toISOString() 
        } 
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 mb-10 px-4">
      
      {/* Container matching the clean white aesthetic */}
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col min-h-[550px]">
        
        {/* Header Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Choose a date</h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">Select a day that works for you.</p>
        </div>

        {/* Centered Calendar Component */}
        <div className="flex-1 flex justify-center items-center mt-10 mb-10">
          <div className="p-4 bg-white rounded-3xl border border-slate-100 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)]">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
              // Purani dates ko disable karne ke liye (Taki user past mein book na kar paye)
              disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
              // Optional: Agar aap Sundays disable karna chahte hain toh:
              // disabled={(date) => date < new Date() || date.getDay() === 0}
            />
          </div>
        </div>

        {/* Footer Actions (Back & Continue) */}
        <div className="flex justify-between items-center pt-6 mt-auto">
          <Button 
            variant="ghost" 
            className="text-slate-700 hover:bg-slate-100 rounded-full px-6 font-semibold"
            onClick={() => navigate(-1)} // Seedha pichle page par le jayega
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          
          <Button 
            disabled={!date}
            className={`rounded-full px-8 h-11 font-semibold transition-all ${
              date 
                ? "bg-[#60b6ff] hover:bg-blue-500 text-white shadow-md shadow-blue-500/20" 
                : "bg-[#60b6ff]/50 text-white cursor-not-allowed"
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

export default SelectDate;