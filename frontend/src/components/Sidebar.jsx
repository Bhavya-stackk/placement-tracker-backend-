import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  ListChecks,
  Code2,
  UserCircle,
  LogOut,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/companies", label: "Companies", icon: Building2 },
  { to: "/tasks", label: "Tasks", icon: ListChecks },
  { to: "/dsa", label: "DSA Progress", icon: Code2 },
  { to: "/profile", label: "Profile", icon: UserCircle },
];

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-white/10 text-white"
        : "text-white/60 hover:text-white hover:bg-white/5"
    }`;

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between bg-navy text-white px-4 py-3">
        <div className="flex items-center gap-2 font-display font-semibold">
          <GraduationCap size={22} className="text-amber" />
          Placement Tracker
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white/80 text-sm border border-white/20 rounded px-3 py-1"
        >
          Menu
        </button>
      </div>

      <aside
        className={`bg-navy text-white w-full md:w-64 md:min-h-screen md:flex md:flex-col md:justify-between px-4 py-6 ${
          mobileOpen ? "block" : "hidden"
        } md:block`}
      >
        <div>
          <div className="hidden md:flex items-center gap-2 px-2 mb-8 font-display font-semibold text-lg">
            <GraduationCap size={24} className="text-amber" />
            Placement Tracker
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={linkClasses}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-8 md:mt-0 border-t border-white/10 pt-4">
          <p className="px-2 text-xs text-white/50 mb-2 truncate">
            Signed in as <span className="text-white/80">{user?.name}</span>
          </p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 w-full transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
