import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ChevronLeft, Check } from "lucide-react";
import { Button } from "../../../components/ui/button";
import api from "../../../Api/api"; // Aapka axios instance

const ReviewBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const finalData = location.state;

  useEffect(() => {
    if (!finalData?.patientDetails) navigate("/patient/book");
  }, [finalData, navigate]);

  // TanStack Query Mutation for submitting the appointment
  const bookAppointmentMutation = useMutation({
    mutationFn: async (payload) => {
      const response = await api.post("/api/appointments/book", payload);
      return response.data;
    },
    onSuccess: (data) => {
      // Success hone par confirmation page par bhej dein
      navigate("/patient/book/success", { state: { confirmedData: data, localData: finalData } });
    },
    onError: (error) => {
      console.error("Booking failed:", error);
      // Yahan aap toast notification dikha sakte hain
    }
  });

  const handleConfirm = () => {
    // API ko bhejne wala payload banayein
    const payload = {
      doctorId: finalData.doctorId,
      date: finalData.selectedDate,
      time: finalData.time,
      patientName: finalData.patientDetails.fullName,
      email: finalData.patientDetails.email,
      phone: finalData.patientDetails.phone,
      reason: finalData.patientDetails.reason,
    };
    
    bookAppointmentMutation.mutate(payload);
  };

  // Date formatting for UI
  const displayDate = finalData?.selectedDate ? new Date(finalData.selectedDate).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : "";

  return (
    <div className="max-w-4xl mx-auto mt-8 mb-10 px-4">
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 min-h-[500px]">
        
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Confirm your appointment</h2>
          <p className="text-slate-500 mt-2">Please review the details below before confirming.</p>
        </div>

      
        {/* Details Table */}
        <div className="divide-y divide-slate-100 border-t border-b border-slate-100 mb-10">
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Doctor</span>
            <span className="font-semibold text-slate-900">
              {finalData?.doctor?.user?.name || "Doctor Name"} • {finalData?.doctor?.specialization || "Specialization"}
            </span>
          </div>
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Hospital</span>
            <span className="font-semibold text-slate-900">
              {finalData?.doctor?.clinicName || "Northstar Hospital"}
            </span>
          </div>
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Date & Time</span>
            <span className="font-semibold text-slate-900">{displayDate} at {finalData?.time}</span>
          </div>
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Patient</span>
            <span className="font-semibold text-slate-900">{finalData?.patientDetails?.fullName}</span>
          </div>
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Contact</span>
            <span className="font-semibold text-slate-900">{finalData?.patientDetails?.email}</span>
          </div>
          <div className="py-4 flex justify-between items-center text-sm md:text-base">
            <span className="text-slate-500">Consultation fee</span>
            <span className="font-bold text-[#0ea5e9]">
              ₹{finalData?.doctor?.fee || "500"}
            </span>
          </div>
        </div>
        {/* Footer Actions */}
        <div className="flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-slate-700 hover:bg-slate-100 rounded-full px-6 font-semibold" disabled={bookAppointmentMutation.isPending}>
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          
          <Button 
            onClick={handleConfirm}
            disabled={bookAppointmentMutation.isPending}
            className="bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-full px-8 h-11 font-semibold shadow-md shadow-sky-500/20"
          >
            {bookAppointmentMutation.isPending ? "Confirming..." : (
              <><Check className="w-4 h-4 mr-2" /> Confirm booking</>
            )}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default ReviewBooking;