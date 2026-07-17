import React, { useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../../../components/ui/button";
import AuthContext from "@/Context/AuthContext";

const PatientDetails = () => {
 const {user}= useContext(AuthContext)
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state; // Pichle steps ka data (doctorId, date, time)

  // React Hook Form initialization
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      fullName: user?.name, 
      email: user?.email,
      phone: "+91",
      reason: ""
    }
  });

  useEffect(() => {
    if (!bookingData?.time) navigate("/patient/book");
  }, [bookingData, navigate]);

  const onSubmit = (data) => {
    // Pichla data aur form data merge karke next page par bhejein
    navigate("/patient/book/review", { 
      state: { ...bookingData, patientDetails: data } 
    });
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 mb-10 px-4">
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col min-h-[500px]">
        
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Your details</h2>
          <p className="text-slate-500 mt-2">We'll use these to reach out.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Full name</label>
              <input 
                {...register("fullName", { required: "Name is required" })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] outline-none transition-all"
                placeholder="John Doe"
              />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Email</label>
              <input 
                type="email"
                {...register("email", { required: "Email is required" })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] outline-none transition-all"
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Phone</label>
              <input 
                {...register("phone", { required: "Phone number is required" })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] outline-none transition-all"
                placeholder="+1 (555) 000-0000"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            {/* Reason */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Reason for visit</label>
              <textarea 
                {...register("reason")}
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] outline-none transition-all resize-none"
                placeholder="Briefly describe your symptoms or reason..."
              ></textarea>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-between items-center pt-6 mt-auto border-t border-slate-50">
            <Button type="button" variant="ghost" onClick={() => navigate(-1)} className="text-slate-700 hover:bg-slate-100 rounded-full px-6 font-semibold">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            
            <Button type="submit" className="bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-full px-8 h-11 font-semibold shadow-md shadow-sky-500/20">
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default PatientDetails;