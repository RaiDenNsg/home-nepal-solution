import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  LogOut,
  Menu,
  X,
  Image,
} from "lucide-react";
import { useState, useEffect } from "react";

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { label: "Contacts", icon: MessageSquare, path: "/admin/contacts" },
    { label: "Quotes", icon: FileText, path: "/admin/quotes" },
    { label: "Projects", icon: Image, path: "/admin/projects" },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative w-[220px] min-w-[220px] bg-[#1B3A6B] text-white transition-all duration-300 flex flex-col z-40 h-full will-change-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } md:translate-x-0`}
        style={{ transform: "translate3d(0, 0, 0)" }}
      >
        {/* Logo Area */}
        <div className="p-6 border-b border-[#00B4D8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00B4D8] rounded-lg flex items-center justify-center font-bold">
              HN
            </div>
            {sidebarOpen && (
              <div className="flex-1">
                <h1 className="text-sm font-bold">Home Nepal</h1>
                <p className="text-xs text-slate-300">Admin</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#00B4D8] text-white"
                    : "text-slate-300 hover:bg-[#2a4a7c]"
                }`}
                title={!sidebarOpen ? item.label : ""}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[#00B4D8] space-y-2">
          {isMobile && (
            <Button
              onClick={() => setSidebarOpen(false)}
              variant="ghost"
              size="sm"
              className="w-full flex items-center gap-2 justify-center text-slate-300 hover:text-white"
              title="Close"
            >
              <X size={18} />
              <span>Close</span>
            </Button>
          )}
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="w-full flex items-center gap-2 justify-center text-slate-300 hover:text-white hover:bg-red-600 hover:bg-opacity-20"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto w-full">
        {/* Mobile Header with Hamburger */}
        {isMobile && (
          <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between md:hidden sticky top-0 z-20">
            <h1 className="text-lg font-bold text-slate-900">Home Nepal Admin</h1>
            <Button
              onClick={() => setSidebarOpen(true)}
              variant="ghost"
              size="sm"
              className="text-slate-900"
            >
              <Menu size={24} />
            </Button>
          </div>
        )}
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
