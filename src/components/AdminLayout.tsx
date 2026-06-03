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
      const mobileView = window.innerWidth < 768;
      setIsMobile(mobileView);
      if (!mobileView) {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [location.pathname, isMobile]);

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

  const renderNavButton = (item: (typeof navItems)[number]) => {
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
      >
        <Icon size={20} />
        <span className="whitespace-nowrap">{item.label}</span>
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[220px] min-w-[220px] bg-[#1B3A6B] text-white flex-col h-full">
        <div className="p-6 border-b border-[#00B4D8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00B4D8] rounded-lg flex items-center justify-center font-bold">
              HN
            </div>
            <div className="flex-1">
              <h1 className="text-sm font-bold">Home Nepal</h1>
              <p className="text-xs text-slate-300">Admin</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">{navItems.map(renderNavButton)}</nav>

        <div className="p-4 border-t border-[#00B4D8] space-y-2">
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
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative h-full w-full bg-[#1B3A6B] text-white flex flex-col">
            <div className="p-6 border-b border-[#00B4D8]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#00B4D8] rounded-lg flex items-center justify-center font-bold">
                    HN
                  </div>
                  <div>
                    <h1 className="text-sm font-bold">Home Nepal</h1>
                    <p className="text-xs text-slate-300">Admin</p>
                  </div>
                </div>
                <Button
                  onClick={() => setSidebarOpen(false)}
                  variant="ghost"
                  size="icon"
                  className="text-slate-200 hover:text-white"
                  title="Close menu"
                >
                  <X size={20} />
                </Button>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">{navItems.map(renderNavButton)}</nav>

            <div className="p-4 border-t border-[#00B4D8]">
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
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 overflow-auto w-full">
        {/* Mobile Header with Hamburger */}
        {isMobile && (
          <div className="bg-white border-b border-slate-200 p-4 flex items-center gap-3 md:hidden sticky top-0 z-20">
            <Button
              onClick={() => setSidebarOpen(true)}
              variant="ghost"
              size="icon"
              className="text-slate-900"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </Button>
            <h1 className="text-lg font-bold text-slate-900">Home Nepal Admin</h1>
          </div>
        )}
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
