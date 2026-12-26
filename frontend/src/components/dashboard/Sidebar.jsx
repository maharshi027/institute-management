import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  FolderPlus,
  Users,
  UserPlus,
  IndianRupee,
  History,
  LogOut,
  ExternalLink,
  FlaskConical,
  X,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", match: ["/dashboard", "/dashboard/home"], label: "Overview", icon: LayoutDashboard },
  { to: "/dashboard/batches", match: ["/dashboard/batches"], label: "All Batches", icon: BookOpen },
  { to: "/dashboard/add-batch", match: ["/dashboard/add-batch"], label: "Add Batch", icon: FolderPlus },
  { to: "/dashboard/students", match: ["/dashboard/students"], label: "All Students", icon: Users },
  { to: "/dashboard/add-student", match: ["/dashboard/add-student"], label: "Add Student", icon: UserPlus },
  { to: "/dashboard/collect-fee", match: ["/dashboard/collect-fee"], label: "Collect Fee", icon: IndianRupee },
  { to: "/dashboard/payment-history", match: ["/dashboard/payment-history"], label: "Payment History", icon: History },
];

const Sidebar = ({ setIsSidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const instituteName = localStorage.getItem("instituteName") || "Dinesh Chemistry";

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("instituteName");
    localStorage.removeItem("email");
    localStorage.removeItem("homeData");
    localStorage.removeItem("batchesData");
    localStorage.removeItem("studentsData");
    navigate("/login");
  };

  return (
    <aside className="flex flex-col h-full w-64 bg-gradient-to-b from-indigo-950 via-indigo-900 to-violet-950 text-white shadow-xl">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link
          to="/dashboard"
          onClick={() => setIsSidebarOpen(false)}
          className="flex items-center gap-2.5 min-w-0"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shrink-0 shadow-md">
            <FlaskConical size={18} />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="font-bold text-sm truncate">{instituteName}</div>
            <div className="text-[10px] uppercase tracking-widest text-indigo-300 font-semibold">
              Admin Portal
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setIsSidebarOpen(false)}
          className="md:hidden p-1.5 rounded-lg text-indigo-200 hover:bg-white/10"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      {/* Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.match.includes(location.pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setIsSidebarOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-white/15 text-white shadow-sm ring-1 ring-white/20"
                  : "text-indigo-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-white/10 space-y-1.5 shrink-0">
        <Link
          to="/"
          onClick={() => setIsSidebarOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-indigo-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ExternalLink size={17} />
          <span>Public Website</span>
        </Link>
        <button
          type="button"
          onClick={logoutHandler}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-200 hover:bg-rose-500/20 hover:text-rose-100 transition-colors"
        >
          <LogOut size={17} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
