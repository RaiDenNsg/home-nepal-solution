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
} from "lucide-react";
import { useState } from "react";

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { label: "Contacts", icon: MessageSquare, path: "/admin/contacts" },
    { label: "Quotes", icon: FileText, path: "/admin/quotes" },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#1B3A6B] text-white transition-all duration-300 flex flex-col`}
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
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-[#00B4D8] text-white"
                    : "text-slate-300 hover:bg-[#2a4a7c]"
                }`}
                title={!sidebarOpen ? item.label : ""}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[#00B4D8] space-y-2">
          <Button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            variant="ghost"
            size="sm"
            className="w-full justify-center text-slate-300 hover:text-white hover:bg-[#2a4a7c]"
            title={sidebarOpen ? "Collapse" : "Expand"}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </Button>
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="w-full flex items-center gap-2 justify-center text-slate-300 hover:text-white hover:bg-red-600 hover:bg-opacity-20"
            title={!sidebarOpen ? "Logout" : ""}
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
