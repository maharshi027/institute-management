import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Menu, LogOut, UserCircle2, ExternalLink } from "lucide-react";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const token = localStorage.getItem("token");
  const instituteName = localStorage.getItem("instituteName") || "Institute Admin";

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [token, navigate]);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("instituteName");
    localStorage.removeItem("email");
    localStorage.removeItem("homeData");
    localStorage.removeItem("batchesData");
    localStorage.removeItem("studentsData");
    navigate("/login");
  };

  if (!token) return null;

  return (
    <div className="h-screen w-full flex bg-slate-100 overflow-hidden">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-200 ease-out md:static md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar setIsSidebarOpen={setIsSidebarOpen} />
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-indigo-100 px-4 sm:px-6 flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-indigo-50"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div className="hidden sm:block truncate">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Institute Dashboard
              </span>
              <h1 className="text-sm font-bold text-foreground truncate">
                {instituteName}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-lg transition-colors"
            >
              <ExternalLink size={14} />
              View Site
            </Link>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <UserCircle2 size={28} className="text-indigo-600 shrink-0" />
              <span className="hidden md:block text-sm font-semibold text-foreground max-w-[160px] truncate">
                {instituteName}
              </span>
              <button
                type="button"
                onClick={logoutHandler}
                className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold px-3 py-2 rounded-lg transition-colors"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
