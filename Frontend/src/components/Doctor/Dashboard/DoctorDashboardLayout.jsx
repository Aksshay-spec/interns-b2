import Sidebar from "@/components/Doctor/Dashboard/Sidebar";
import TopNavbar from "@/components/Doctor/Dashboard/TopNavbar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const DoctorDashboardLayout = () => {
     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
      const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
      };
      
    
      return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 font-sans">
          
          {/* 1. Sidebar (Fixed position for both mobile and desktop) */}
          <div className={`
            fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out md:translate-x-0
            ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          `}>
            <Sidebar closeMobileMenu={() => setIsMobileMenuOpen(false)} />
          </div>
    
          {/* 2. Mobile Overlay (Jab phone par menu khulega) */}
          {isMobileMenuOpen && (
            <div 
              className="fixed inset-0 bg-slate-900/50 z-30 md:hidden backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
    
        
          <div className="flex flex-col min-h-screen md:pl-64 transition-all duration-300">
            
            {/* Top Navbar */}
            <TopNavbar toggleMobileMenu={toggleMobileMenu} />
    
            {/* Dynamic Page Content */}
            <main className="flex-1 p-4 md:p-6 lg:p-8">
  
              <Outlet />
            </main>
          </div>
          
        </div>
      );
    };
    

export default DoctorDashboardLayout;