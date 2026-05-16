import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CreditCard,
  FileText,
  Settings,
  Users,
  Box,
  LogOut,
  CalendarDays,
  ChevronLeft,
  Menu,
  X,
  Bell,
  UserCircle,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Pembayaran baru", time: "5 menit lalu", read: false },
    { id: 2, title: "Booking confirmed", time: "1 jam lalu", read: false },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Check screen size for sidebar collapse
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      } else {
        setSidebarCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menu = [
    { title: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { title: "Pembayaran", path: "/admin/payments", icon: <CreditCard size={20} /> },
    { title: "Laporan", path: "/admin/reports", icon: <FileText size={20} /> },
    { title: "Layanan", path: "/admin/services", icon: <Box size={20} /> },
    { title: "Unit", path: "/admin/units", icon: <Settings size={20} /> },
    { title: "Event & Berita", path: "/admin/events", icon: <CalendarDays size={20} /> },
    { title: "Admin", path: "/admin/admins", icon: <Users size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/admin/login");
  };

  const getPageTitle = () => {
    const currentMenu = menu.find(m => m.path === location.pathname);
    return currentMenu?.title || "Dashboard";
  };

  const roleLabel = role === "SUPER_ADMIN" ? "Super Admin" : "Admin Operasional";
  const roleColor = role === "SUPER_ADMIN" ? "from-red-500 to-pink-500" : "from-blue-500 to-cyan-500";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside 
        className={`fixed top-0 left-0 h-full z-50 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-white/10 shadow-2xl transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? 'w-[70px]' : 'w-[280px]'}
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center justify-between px-5 py-6 border-b border-white/10 ${sidebarCollapsed ? 'justify-center' : ''}`}>
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
                BizRIL Admin
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                {roleLabel}
              </p>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C59B27] flex items-center justify-center">
              <span className="text-sm font-bold text-black">B</span>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden p-1.5 rounded-lg lg:block hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {menu.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.title}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300
                  ${active 
                    ? "bg-gradient-to-r from-[#D4AF37]/20 to-transparent border-l-2 border-[#D4AF37]" 
                    : "hover:bg-white/5"
                  }
                  ${sidebarCollapsed ? 'justify-center' : ''}
                `}
              >
                <span className={`transition ${active ? "text-[#D4AF37]" : "text-gray-500 group-hover:text-white"}`}>
                  {item.icon}
                </span>
                {!sidebarCollapsed && (
                  <span className={`text-sm transition ${active ? "text-white font-medium" : "text-gray-400 group-hover:text-white"}`}>
                    {item.title}
                  </span>
                )}
                {active && !sidebarCollapsed && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Logout Button */}
        <div className="p-3 pb-6 border-t border-white/10">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 w-full px-3 py-2.5 text-sm rounded-xl transition-all duration-300 text-gray-400 hover:bg-red-500/10 hover:text-red-400 group
              ${sidebarCollapsed ? 'justify-center' : ''}
            `}
          >
            <LogOut size={20} className="group-hover:text-red-400" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-[70px]' : 'lg:ml-[280px]'}`}>
        
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-4 border-b bg-slate-900/80 backdrop-blur-xl border-white/10 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white rounded-lg lg:hidden hover:bg-white/10"
            >
              <Menu size={20} />
            </button>
            
            {/* Page Title */}
            <div>
              <h1 className="text-xl font-semibold text-white lg:text-2xl">{getPageTitle()}</h1>
              <p className="text-xs text-gray-400 mt-0.5 hidden lg:block">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 transition-colors rounded-lg hover:bg-white/10"
              >
                <Bell size={20} className="text-gray-400 hover:text-white" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute w-2 h-2 bg-red-500 rounded-full top-1 right-1 animate-pulse" />
                )}
              </button>
              
              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 z-50 mt-2 overflow-hidden border shadow-2xl w-80 bg-slate-800 rounded-xl border-white/10">
                  <div className="px-4 py-3 border-b border-white/10">
                    <h3 className="font-semibold text-white">Notifikasi</h3>
                  </div>
                  <div className="overflow-y-auto max-h-80">
                    {notifications.map(notif => (
                      <div key={notif.id} className="px-4 py-3 transition-colors cursor-pointer hover:bg-white/5">
                        <p className="text-sm text-white">{notif.title}</p>
                        <p className="mt-1 text-xs text-gray-500">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 text-center border-t border-white/10">
                    <button className="text-xs text-[#D4AF37] hover:underline">Lihat Semua</button>
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile */}
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${roleColor} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                {roleLabel.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-white">Administrator</p>
                <p className="text-xs text-gray-400">{roleLabel}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}