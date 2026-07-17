import { Home, Calendar, Users, User, Settings, HeartPulse, HelpCircle ,Stethoscope,Hospital,ClipboardPlus} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../../ui/button";

const Sidebar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", icon: Home, path: "/admin/dashboard" },
    { name: "Doctors", icon: Stethoscope, path: "/admin/doctors" },
    { name: "Patients", icon: Users, path: "/admin/patients" },
    { name: "Appointments", icon: Calendar, path: "/doctor/appointments" },
     { name: "Hospitals", icon: Hospital, path: "/admin/hospitals" },
      { name: "Clinics", icon: ClipboardPlus, path: "/admin/clinics" },
    { name: "Profile", icon: User, path: "/doctor/profile" },
    { name: "Settings", icon: Settings, path: "/doctor/settings" },
  ];

  return (
    <aside className="w-64 h-screen bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col hidden md:flex fixed left-0 top-0">
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-full text-white">
          <HeartPulse size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">MediBook</h1>
          <p className="text-xs text-slate-500 font-medium tracking-widest">HEALTH SUITE</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link key={link.name} to={link.path}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors cursor-pointer mb-1 ${
                  isActive
                    ? "bg-blue-500 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <link.icon size={20} />
                <span className="font-medium text-sm">{link.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Support Card */}
      <div className="p-4 mb-4">
        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">Need help?</h4>
          <p className="text-xs text-slate-500 mb-4">Contact your care coordinator anytime.</p>
          <Button variant="outline" className="w-full text-xs font-semibold bg-white dark:bg-slate-950">
            Contact support
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;