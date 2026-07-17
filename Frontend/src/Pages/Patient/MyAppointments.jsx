import React, { useContext, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, Calendar, Clock, UserRound } from "lucide-react";
import { Button } from "../../components/ui/button";
import api from "../../Api/api";
import AuthContext from "@/Context/AuthContext";

const MyAppointments = () => {
  // Context API se user info nikalna (agar zaroorat ho)
  // const { user } = useAuth(); 
  const {user} = useContext(AuthContext)
  
  const queryClient = useQueryClient();
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filters = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

  // 1. TanStack Query: Fetch Appointments
  const { data: appointments = [], isLoading, isError } = useQuery({
    queryKey: ["myAppointments"],
    queryFn: async () => {
      // Backend automatically token se patient ki id nikal lega
      const response = await api.get("/api/appointments/me"); 
      return response.data;
    },
  });

  // 2. TanStack Query: Cancel Appointment Mutation
  const cancelMutation = useMutation({
    mutationFn: async (appointmentId) => {
      await api.patch(`/api/appointments/${appointmentId}/cancel`);
    },
    onSuccess: () => {
      // Data change hone par list ko auto-refresh/re-fetch karega
      queryClient.invalidateQueries(["myAppointments"]);
    },
  });

  // 3. Filtering & Searching Logic
  const filteredAppointments = appointments.filter((app) => {
    // Check Filter
    const matchesFilter = activeFilter === "All" || app.status.toLowerCase() === activeFilter.toLowerCase();
    
    // Check Search (Doctor name match)
    const doctorName = app.doctor?.user?.name || "";
    const matchesSearch = doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  // Helper function for status badge colors
  const getStatusBadge = (status) => {
    switch (status.toUpperCase()) {
      case "PENDING":
        return "bg-amber-100 text-amber-600";
      case "CONFIRMED":
        return "bg-sky-100 text-sky-600";
      case "COMPLETED":
        return "bg-emerald-100 text-emerald-600";
      case "CANCELLED":
        return "bg-red-100 text-red-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Appointments</h1>
          <p className="text-slate-500 text-sm mt-1">{filteredAppointments.length} results</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 transition-all"
          />
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide bg-slate-50 p-1.5 rounded-full w-max border border-slate-100">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeFilter === filter
                ? "bg-white text-slate-800 shadow-sm border border-slate-200"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Dynamic Content Area */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-[#0ea5e9] rounded-full animate-spin"></div>
        </div>
      ) : isError ? (
        <div className="text-center py-10 text-red-500">Failed to load appointments. Please try again.</div>
      ) : filteredAppointments.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
          <p className="text-slate-500 font-medium">No appointments found.</p>
        </div>
      ) : (
        
        /* Appointments Grid */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredAppointments.map((app) => (
            <div key={app.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
              
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-1">Doctor</p>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">
                      {app.doctor?.user?.name || "Unknown Doctor"}
                    </h3>
                    <p className="text-[#0ea5e9] text-sm font-medium mt-0.5">
                      {app.doctor?.specialization || "Specialist"}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${getStatusBadge(app.status)}`}>
                    {app.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Calendar size={16} className="text-slate-400" />
                    {new Date(app.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Clock size={16} className="text-slate-400" />
                    {app.time}
                  </div>
                  <div className="col-span-2 flex items-center gap-2 text-sm text-slate-600 font-medium mt-1">
                    <UserRound size={16} className="text-slate-400" />
                    {app.reason || "Routine check-up"}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-8">
                <Button variant="outline" className="rounded-full px-6 h-9 text-sm font-semibold border-slate-200 text-slate-700">
                  View
                </Button>
                {/* Only show Cancel button if status is Pending or Confirmed */}
                {(app.status === "PENDING" || app.status === "CONFIRMED") && (
                  <Button 
                    className="rounded-full px-6 h-9 text-sm font-semibold bg-red-500 hover:bg-red-600 text-white"
                    onClick={() => {
                      if(window.confirm("Are you sure you want to cancel this appointment?")) {
                        cancelMutation.mutate(app.id);
                      }
                    }}
                    disabled={cancelMutation.isPending}
                  >
                    {cancelMutation.isPending ? "Cancelling..." : "Cancel"}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;