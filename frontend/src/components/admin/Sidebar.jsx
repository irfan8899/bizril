import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CreditCard,
  FileText,
  Settings,
  Users,
  Box,
  CalendarDays,
  ShieldCheck,
  Building2,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const location = useLocation();
  const role = localStorage.getItem("role");
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { title: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} />, roles: ["ADMIN_OPS", "SUPER_ADMIN"] },
    { title: "Pembayaran", path: "/admin/payments", icon: <CreditCard size={20} />, roles: ["ADMIN_OPS", "SUPER_ADMIN"] },
    { title: "Laporan", path: "/admin/reports", icon: <FileText size={20} />, roles: ["ADMIN_OPS", "SUPER_ADMIN"] },
    { title: "Layanan", path: "/admin/services", icon: <Box size={20} />, roles: ["SUPER_ADMIN"] },
    { title: "Unit", path: "/admin/units", icon: <Settings size={20} />, roles: ["SUPER_ADMIN"] },
    { title: "Event & Berita", path: "/admin/events", icon: <CalendarDays size={20} />, roles: ["SUPER_ADMIN"] },
    { title: "Kelola Admin", path: "/admin/admins", icon: <Users size={20} />, roles: ["SUPER_ADMIN"] },
  ];

  // Filter menu berdasarkan role
  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  const isActive = (path) => {
    return location.pathname === path;
  };

  const roleLabel = role === "SUPER_ADMIN" ? "Super Admin" : "Admin Operasional";
  const roleColor = role === "SUPER_ADMIN" ? "from-red-500 to-pink-500" : "from-blue-500 to-cyan-500";

  return (
    <aside 
      className={`fixed top-0 left-0 h-full bg-gradient-to-b from-slate-900 to-slate-800 border-r border-white/10 shadow-2xl transition-all duration-300 z-50
        ${collapsed ? 'w-[70px]' : 'w-[260px]'}
      `}
    >
      {/* Logo */}
      <div className={`flex items-center justify-between px-4 py-5 border-b border-white/10 ${collapsed ? 'justify-center' : ''}`}>
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
              BizRIL Admin
            </h1>
            <p className="mt-1 text-xs text-gray-500">{roleLabel}</p>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C59B27] flex items-center justify-center">
            <span className="text-sm font-bold text-black">B</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden p-1.5 rounded-lg lg:block hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {filteredMenu.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group
                ${active 
                  ? "bg-gradient-to-r from-[#D4AF37]/20 to-transparent border-l-2 border-[#D4AF37]" 
                  : "hover:bg-white/5"
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <span className={`transition ${active ? "text-[#D4AF37]" : "text-gray-500 group-hover:text-white"}`}>
                {item.icon}
              </span>
              {!collapsed && (
                <span className={`text-sm transition ${active ? "text-white font-medium" : "text-gray-400 group-hover:text-white"}`}>
                  {item.title}
                </span>
              )}
              {active && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Role Badge & Logout */}
      <div className="p-3 pb-6 border-t border-white/10">
        {/* Role Badge - only show when expanded */}
        {!collapsed && (
          <div className={`flex items-center gap-2 px-3 py-2 mb-3 rounded-xl bg-gradient-to-r ${roleColor}/10 border border-white/10`}>
            <ShieldCheck className={`w-4 h-4 ${role === "SUPER_ADMIN" ? "text-red-400" : "text-blue-400"}`} />
            <span className="text-xs text-gray-400">{roleLabel}</span>
          </div>
        )}
        
        {/* Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            window.location.href = "/admin/login";
          }}
          className={`flex items-center gap-3 w-full px-3 py-2.5 text-sm rounded-xl transition-all duration-300 text-gray-400 hover:bg-red-500/10 hover:text-red-400 group
            ${collapsed ? 'justify-center' : ''}
          `}
        >
          <LogOut size={20} className="group-hover:text-red-400" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}