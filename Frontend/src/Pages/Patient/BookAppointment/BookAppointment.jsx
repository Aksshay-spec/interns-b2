import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui//avatar";
import { Button } from "../../../components/ui/button";
import api from "../../../Api/api";

const BookAppointment = () => {

    const navigate = useNavigate()
  const [selectedDisease, setSelectedDisease] = useState("");
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const diseases = [
    "Heart Problem", "High Blood Pressure", "Chest Pain",
    "Skin Problem", "Acne", "Allergy", "Eczema",
    "Bone Problem", "Joint Pain", "Fracture", "Back Pain",
  ];

  const handleDiseaseChange = async (e) => {
    const disease = e.target.value;
    setSelectedDisease(disease);
    setAvailableDoctors([]); 
    setSelectedDoctorId(null); // Nayi bimari select karne par pichla selection hat jayega

    if (!disease) return;

    setIsLoading(true); // Loading spinner chalu karein

    try {
      const response = await api.get(
        `/api/doctors/search?condition=${encodeURIComponent(disease)}`
      );
      setAvailableDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      setAvailableDoctors([]);
    } finally {
      setIsLoading(false); // Loading spinner band karein
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 mb-10 px-4">
      
      {/* Container matching the clean white aesthetic */}
      <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-100">
        
        {/* Step 1: Condition Selection */}
        <div className="mb-10">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            What are you looking for?
          </label>
          <select
            className="w-full md:w-1/2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all cursor-pointer disabled:opacity-50"
            value={selectedDisease}
            onChange={handleDiseaseChange}
            disabled={isLoading}
          >
            <option value="">-- Select Health Condition --</option>
            {diseases.map((disease) => (
              <option key={disease} value={disease}>
                {disease}
              </option>
            ))}
          </select>
        </div>

        {/* Step 2: Dynamic Content Area */}
        
        {/* State A: Loading */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 animate-in fade-in duration-300">
            <div className="w-12 h-12 border-4 border-blue-100 border-t-[#0ea5e9] rounded-full animate-spin shadow-sm"></div>
            <p className="mt-4 text-slate-500 font-medium text-sm">
              Finding the best specialists...
            </p>
          </div>

        ) : availableDoctors.length > 0 ? (
          
          /* State B: Doctors Found (Modern Pill Cards) */
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">Choose your doctor</h2>
            <p className="text-slate-500 mb-6 text-sm">Pick a specialist from our verified network.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableDoctors.map((doctor) => {
                // Handle different ID formats (Prisma/SQL id)
                const doctorId = doctor.id ;
                const isSelected = selectedDoctorId === doctorId;

                return (
                  <div 
                    key={doctorId}
                    onClick={() => setSelectedDoctorId(doctorId)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                      isSelected 
                        ? "border-[#0ea5e9] bg-[#0ea5e9]/5 shadow-sm" 
                        : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Avatar className="h-14 w-14 border border-slate-100 shadow-sm">
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${doctorId}`} />
                      <AvatarFallback className="bg-blue-100 text-[#0ea5e9] font-bold text-lg">
                        {doctor.user?.name?.charAt(0).toUpperCase() || "👨‍⚕️"}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <h4 className="font-bold text-slate-900 text-base leading-tight line-clamp-1">
                        {doctor.user?.name}
                      </h4>
                      <p className="text-[#0ea5e9] text-xs font-medium mt-0.5">
                        {doctor.specialization}
                      </p>
                      <p className="text-slate-500 text-xs mt-1 font-medium flex items-center gap-1">
                        ₹{doctor.fee || "500"} <span className="text-slate-300">•</span> {doctor.experience ? `${doctor.experience}y exp` : "Highly exp"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step 3: Footer Actions */}
            <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-100">
              <Button variant="ghost" className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full px-6">
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              
              <Button 
                disabled={!selectedDoctorId}
                className={`rounded-full px-8 h-11 font-semibold transition-all ${
                  selectedDoctorId 
                    ? "bg-[#0ea5e9] hover:bg-sky-600 text-white shadow-md shadow-sky-500/20" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
                // onClick mein navigate lagayein aur state mein doctorId bhej dein
                onClick={() => {
  // Jo doctor select hua hai uski details find karo
  const selectedDoc = availableDoctors.find(doc => (doc.id) === selectedDoctorId);
  // Navigate karte waqt doctorId ke sath poora doctor object bhi bhej do
  navigate('/patient/book/date', {state: { doctorId: selectedDoctorId, doctor: selectedDoc } 
  });
}}
              >
                Continue <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>

        ) : selectedDisease && availableDoctors.length === 0 ? (
          
          /* State C: Empty State (No doctors found) */
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 mt-6 animate-in fade-in duration-300">
            <span className="text-4xl mb-3 block">🩺</span>
            <h3 className="text-lg font-semibold text-slate-800">No Specialists Found</h3>
            <p className="text-sm text-slate-500 mt-1">
              We couldn't find any doctors for "{selectedDisease}".
            </p>
          </div>

        ) : null}

      </div>
    </div>
  );
};

export default BookAppointment;