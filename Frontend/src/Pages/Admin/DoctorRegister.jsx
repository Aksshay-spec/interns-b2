import React from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { 
  User, Mail, Lock, Stethoscope, Building2, 
  BadgeDollarSign, Award, ArrowRight, Activity, Phone
} from "lucide-react";
import api from "../../Api/api";

const registerDoctor = async (data) => {
  const res = await api.post("/auth/doctors/register", data);
  return res.data;
};

function DoctorRegister() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: registerDoctor,
    onSuccess: () => {
      alert("Welcome aboard! Doctor Profile Created.");
      reset(); // Form ko clear karne ke liye
    },
    onError: (error) => {
      alert("Registration failed. Please try again.");
    },
  });

  const onSubmit = (data) => {
    // String numbers ko Integer banaya
    const payload = {
      ...data,
      experience: Number(data.experience),
      fee: Number(data.fee),
    };
    
    console.log("Final Registration Payload:", payload);
    mutation.mutate(payload);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl w-full bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2rem] shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[#0ea5e9] mb-4">
            <Activity size={24} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Doctor Registration
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm md:text-base">
            Create clinical profile. Doctor will set their schedule from their dashboard later.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="text" className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.name ? "border-red-400" : "border-slate-200"}`} placeholder="Dr. John Doe" {...register("name", { required: "Name is required" })} />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input
  type="email"
  placeholder="doctor@healthcare.com"
  className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${
    errors.email ? "border-red-400" : "border-slate-200"
  }`}
  {...register("email", {
    required: "Email is required",
    validate: (value) => {
      let message = true;

      Mailcheck.run({
        email: value,
        suggested: (suggestion) => {
          message = `Did you mean ${suggestion.full}?`;
        },
        empty: () => {},
      });

      return message;
    },
  })}
/>
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Phone Number Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input 
                  type="tel" 
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.phone ? "border-red-400" : "border-slate-200"}`} 
                  placeholder="9876543210" 
                  {...register("phone", { 
                    required: "Phone number is required",
                       pattern: {
                                value: /^[6-9]\d{9}$/,
                                message: "Enter a valid 10-digit mobile number",
                                 },

                  })} 
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="password" className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.password ? "border-red-400" : "border-slate-200"}`} placeholder="••••••••" {...register("password", { required: "Required", minLength: 6 })} />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {/* Specialization */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Specialization</label>
              <div className="relative">
                <Stethoscope className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="text" className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.specialization ? "border-red-400" : "border-slate-200"}`} placeholder="Cardiologist" {...register("specialization", { required: "Required" })} />
              </div>
              {errors.specialization && <p className="text-red-500 text-xs mt-1">{errors.specialization.message}</p>}
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Experience (Years)</label>
              <div className="relative">
                <Award className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="number" min="0" className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.experience ? "border-red-400" : "border-slate-200"}`} placeholder="8" {...register("experience", { required: "Required" })} />
              </div>
              {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience.message}</p>}
            </div>

            {/* Fee */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">Consultation Fee (₹)</label>
              <div className="relative">
                <BadgeDollarSign className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="number" min="0" className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none ${errors.fee ? "border-red-400" : "border-slate-200"}`} placeholder="500" {...register("fee", { required: "Required" })} />
              </div>
              {errors.fee && <p className="text-red-500 text-xs mt-1">{errors.fee.message}</p>}
            </div>
            
            {/* Clinic Name */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Clinic Name <span className="text-slate-400 font-normal">(Optional)</span></label>
              <div className="relative">
                <Building2 className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <input type="text" className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-[#0ea5e9]/50 outline-none" placeholder="City Medical Center" {...register("clinicName")} />
              </div>
            </div>

          </div>

          {/* Submit Button */}
          <div className="pt-6 mt-6 border-t border-slate-100">
            <button type="submit" disabled={mutation.isPending} className="w-full flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold text-white bg-[#0ea5e9] hover:bg-sky-600 shadow-lg shadow-sky-500/30 transition-all">
              {mutation.isPending ? "Registering..." : <>Complete Registration <ArrowRight size={18} /></>}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}

export default DoctorRegister;