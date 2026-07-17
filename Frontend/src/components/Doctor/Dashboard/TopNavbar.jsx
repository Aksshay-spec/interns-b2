import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, Menu, Sun, Moon, User, Settings, LogOut } from "lucide-react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import {
  DropdownMenu,DropdownMenuContent,DropdownMenuItem, DropdownMenuSeparator,DropdownMenuTrigger,} from "../../ui/dropdown-menu";
import AuthContext from "@/Context/AuthContext";

const TopNavbar = ({ toggleMobileMenu }) => {
  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(false);

  const {user,setUser , handleLogout} = useContext(AuthContext)
 const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token) {
      navigate("/", { replace: true });
    }

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [navigate, setUser]);



  // Dark mode toggle function (HTML tag me 'dark' class add/remove karega)
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-4 md:px-8 md:py-6 bg-[#f8fafc]/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
      
      {/* Left Side: Title & Mobile Menu Button */}
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-slate-600 dark:text-slate-300"
          onClick={toggleMobileMenu}
        >
          <Menu size={24} />
        </Button>
        <h2 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white hidden sm:block">
          Doctor Dashboard
        </h2>
      </div>

      {/* Right Side: Search, Theme Toggle, Notification & Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        
        <div className="relative hidden sm:flex items-center">
          <Search className="absolute left-3 text-slate-400" size={16} />
          <Input 
            type="text" 
            placeholder="Search..." 
            className="pl-9 w-48 md:w-64 rounded-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus-visible:ring-blue-500"
          />
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </Button>

        <Button variant="ghost" size="icon" className="relative rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-blue-600 rounded-full border border-white dark:border-slate-950"></span>
        </Button>

      {/* --- NEW DROPDOWN MENU SECTION --- */}
        <DropdownMenu>
          {/* Yahan se asChild hata diya gaya hai aur div ki classes DropdownMenuTrigger par laga di hain */}
          <DropdownMenuTrigger className="flex items-center gap-2 md:gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full pl-1 pr-3 md:pr-4 py-1 cursor-pointer hover:shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all outline-none">
            <Avatar className="h-8 w-8 md:h-9 md:w-9">
              <AvatarImage src="https://i.pravatar.cc/150?u=alex" alt="Alex Morgan" />
              <AvatarFallback className="bg-blue-100 text-blue-600 font-medium">{user?.name?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{user?.name}</p>
              <p className="text-[10px] text-slate-500 font-medium leading-tight">{user?.doctor?.specialization || "Doctor"}</p>
            </div>
          </DropdownMenuTrigger>

          {/* Dropdown Content */}
          <DropdownMenuContent align="end" className="w-56 mt-2 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-none p-2">
            
            {/* FIX: DropdownMenuLabel hata kar normal <div> use kiya gaya hai */}
            <div className="font-bold text-base text-slate-800 dark:text-white px-3 py-2.5">
              My account
            </div>
            
            <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800 mb-1" />
            
            <DropdownMenuItem className="cursor-pointer rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 px-3 py-3 text-slate-700 dark:text-slate-300 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900 focus:text-slate-900 dark:focus:text-white outline-none">
              <User className="mr-3 h-4 w-4 text-slate-500" />
              <span className="font-medium text-sm">Profile</span>
            </DropdownMenuItem>
            
            <DropdownMenuItem className="cursor-pointer rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 px-3 py-3 text-slate-700 dark:text-slate-300 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900 focus:text-slate-900 dark:focus:text-white outline-none">
              <Settings className="mr-3 h-4 w-4 text-slate-500" />
              <span className="font-medium text-sm">Settings</span>
            </DropdownMenuItem>
            
            <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800 my-1" />
            
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 px-3 py-3 text-slate-700 dark:text-slate-300 transition-colors focus:bg-slate-50 dark:focus:bg-slate-900 focus:text-slate-900 dark:focus:text-white outline-none">
              <LogOut className="mr-3 h-4 w-4 text-slate-500" />
              <span className="font-medium text-sm">Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  );
};

export default TopNavbar;