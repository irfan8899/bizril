import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useEffect, useRef, useState, useCallback, memo } from "react";
import MyBooking from "../pages/user/MyBooking";
import {
  UserIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  TicketIcon,
  ChevronDownIcon,
  XMarkIcon,
  Bars3Icon,
  BuildingOfficeIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon,
  NewspaperIcon,
  QuestionMarkCircleIcon,
  StarIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";

// Utility functions
const throttle = (func, limit) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Menu Data
const aboutMenus = [
  { name: "Tentang Kami", path: "/tentang", icon: BuildingOfficeIcon },
  { name: "Visi & Misi", path: "/visi-misi", icon: StarIcon },
  { name: "Struktur Organisasi", path: "/struktur", icon: UserIcon },
];

const serviceMenus = [
  { name: "Layanan kami", path: "/layanan/gedung", icon: BuildingOfficeIcon },
  { name: "Event", path: "/layanan/event", icon: CalendarIcon },
  { name: "Custom Request", path: "/layanan/custom", icon: Cog6ToothIcon },
];

const infoMenus = [
  { name: "Blog", path: "/blog", icon: NewspaperIcon },
  { name: "FAQ", path: "/faq", icon: QuestionMarkCircleIcon },
  { name: "Testimoni", path: "/testimoni", icon: ChatBubbleLeftRightIcon },
];

export default function Navbar() {
  const [openProfile, setOpenProfile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showBookings, setShowBookings] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";
  const hiddenRoutes = ["/login", "/register", "/admin/login"];

  // Optimasi scroll handler dengan requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Login state
  const checkLogin = useCallback(() => {
    const token = localStorage.getItem("token") || localStorage.getItem("userToken");
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    checkLogin();
    window.addEventListener("login", checkLogin);
    return () => window.removeEventListener("login", checkLogin);
  }, [checkLogin]);

  // Fetch user
  useEffect(() => {
    const abortController = new AbortController();
    
    const fetchUser = async () => {
      const token = localStorage.getItem("token") || localStorage.getItem("userToken");
      if (!token) return;
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
          signal: abortController.signal,
        });
        const data = await res.json();
        if (data.user) setUser(data.user);
      } catch (err) {
        if (err.name !== "AbortError") console.log(err);
      }
    };
    
    fetchUser();
    return () => abortController.abort();
  }, [location.pathname]);

  // Click outside
  useEffect(() => {
    if (location.pathname.startsWith("/admin") || hiddenRoutes.includes(location.pathname)) {
      return;
    }
    
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target) && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [location.pathname, mobileMenuOpen]);

  // Prevent body scroll
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("login"));
    navigate("/login");
  }, [navigate]);

  // Don't render navbar on admin or hidden routes
  if (hiddenRoutes.includes(location.pathname) || location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 will-change-transform
          ${isHome && !scrolled
            ? "bg-transparent"
            : "bg-[#0A1A16]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
          }`}
        style={{ transform: 'translateZ(0)' }}
      >
        <div className="flex items-center justify-between px-4 py-3 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10">
              <img 
                src={logo} 
                className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105" 
                alt="BizRIL Logo"
                width="40" 
                height="40"
                loading="eager"
              />
            </div>
            <div className="hidden leading-tight md:block">
              <p className="text-sm font-bold tracking-wider text-white">
                Biz<span className="text-[#D4AF37]">RIL</span>
              </p>
              <p className="text-[10px] text-gray-400 tracking-wide whitespace-nowrap">
                Business Platform
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="items-center hidden gap-6 text-sm lg:gap-8 md:flex">
            <MenuLink to="/">Beranda</MenuLink>
            <Dropdown title="Tentang" items={aboutMenus} />
            <Dropdown title="Layanan" items={serviceMenus} />
            <Dropdown title="Informasi" items={infoMenus} />
            <MenuLink to="/kontak">Kontak</MenuLink>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="hidden px-4 py-1.5 text-sm text-white transition border rounded-full md:block border-white/20 hover:bg-white/10"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 text-sm font-semibold text-black transition-all rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:shadow-md hover:scale-105"
                >
                  Daftar
                </Link>
              </>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setOpenProfile(prev => !prev)}
                  className="flex items-center gap-2 px-2 py-1 transition-all rounded-full hover:bg-white/10"
                  aria-label="Profile menu"
                >
                  <div className="relative">
                    <img
                      src={user?.photo || `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=D4AF37&color=fff&length=1`}
                      className="object-cover w-8 h-8 rounded-full"
                      alt="Avatar"
                      width="32"
                      height="32"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=D4AF37&color=fff&length=1`;
                      }}
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0A1A16]"></span>
                  </div>
                  {user && (
                    <span className="hidden text-sm text-gray-200 md:inline">
                      {user.name?.split(" ")[0] || "User"}
                    </span>
                  )}
                  <ChevronDownIcon className={`hidden w-4 h-4 text-gray-400 transition-transform duration-200 md:block ${openProfile ? "rotate-180" : ""}`} />
                </button>

                {/* Profile Dropdown */}
                {openProfile && (
                  <div className="absolute right-0 w-56 mt-2 overflow-hidden bg-[#0F1F1C]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-xl">
                    <div className="px-4 py-3 border-b border-white/10">
                      <p className="text-sm font-semibold text-white truncate">{user?.name || "User"}</p>
                      <p className="text-xs text-gray-400 truncate">{user?.email || "user@example.com"}</p>
                    </div>
                    <Link 
                      to="/user/profile" 
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-white/5"
                      onClick={() => setOpenProfile(false)}
                    >
                      <UserIcon className="w-4 h-4" /> Profile
                    </Link>
                    <button 
                      onClick={() => { 
                        setShowBookings(true); 
                        setOpenProfile(false); 
                      }} 
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-white/5"
                    >
                      <TicketIcon className="w-4 h-4" /> Riwayat Pesanan
                    </button>
                    <button 
                      onClick={handleLogout} 
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10"
                    >
                      <ArrowRightOnRectangleIcon className="w-4 h-4" /> Keluar
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 text-white rounded-lg md:hidden hover:bg-white/10"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#0F1F1C] z-[100] transform transition-transform duration-300 ease-out shadow-2xl md:hidden
          ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img src={logo} className="w-7 h-7" alt="Logo" />
              <span className="font-bold text-white">Biz<span className="text-[#D4AF37]">RIL</span></span>
            </div>
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              className="p-1 text-gray-400 transition-colors rounded-lg hover:text-white hover:bg-white/10"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
          
          {/* Mobile Menu Links */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex flex-col gap-1">
              <MobileMenuLink to="/" onClick={() => setMobileMenuOpen(false)}>Beranda</MobileMenuLink>
              <MobileDropdown title="Tentang" items={aboutMenus} onClose={() => setMobileMenuOpen(false)} />
              <MobileDropdown title="Layanan" items={serviceMenus} onClose={() => setMobileMenuOpen(false)} />
              <MobileDropdown title="Informasi" items={infoMenus} onClose={() => setMobileMenuOpen(false)} />
              <MobileMenuLink to="/kontak" onClick={() => setMobileMenuOpen(false)}>Kontak</MobileMenuLink>
            </div>
          </div>
          
          {/* Mobile Menu Footer (Auth) */}
          {!isLoggedIn && (
            <div className="p-4 border-t border-white/10">
              <Link 
                to="/login" 
                onClick={() => setMobileMenuOpen(false)} 
                className="block w-full py-2 mb-2 text-center text-white transition-colors border rounded-lg border-white/20 hover:bg-white/10"
              >
                Masuk
              </Link>
              <Link 
                to="/register" 
                onClick={() => setMobileMenuOpen(false)} 
                className="block w-full py-2 text-center text-black transition-colors rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:opacity-90"
              >
                Daftar
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[99] md:hidden" 
          onClick={() => setMobileMenuOpen(false)} 
        />
      )}

      {/* Booking History Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[90%] sm:w-[400px] bg-[#0F1F1C] z-[200]
          transform transition-transform duration-300 ease-out shadow-2xl
          ${showBookings ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <TicketIcon className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="text-base font-semibold text-white">Riwayat Pesanan</h2>
            </div>
            <button 
              onClick={() => setShowBookings(false)} 
              className="p-1 text-gray-400 transition-colors rounded-lg hover:text-white hover:bg-white/10"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            <MyBooking />
          </div>
        </div>
      </div>

      {/* Booking Panel Overlay */}
      {showBookings && (
        <div 
          className="fixed inset-0 bg-black/50 z-[199]" 
          onClick={() => setShowBookings(false)} 
        />
      )}
    </>
  );
}

// ================= DESKTOP COMPONENTS =================

// Desktop Menu Link
const MenuLink = memo(({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#D4AF37] after:to-[#C59B27] hover:after:w-full after:transition-all after:duration-300 ${
        isActive ? "text-[#D4AF37] after:w-full" : "hover:text-[#D4AF37]"
      }`
    }
  >
    {children}
  </NavLink>
));

// Desktop Dropdown
const Dropdown = memo(({ title, items }) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef(null);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        clearTimeout(timeoutRef.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        timeoutRef.current = setTimeout(() => setOpen(false), 150);
      }}
    >
      <span className="flex items-center gap-1 text-sm cursor-pointer text-white transition-colors hover:text-[#D4AF37]">
        {title}
        <ChevronDownIcon className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </span>

      {open && (
        <div className="absolute left-0 mt-2 w-56 overflow-hidden bg-[#0F1F1C]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-xl">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link
                key={i}
                to={item.path}
                className="flex items-center justify-between px-4 py-3 text-sm text-gray-200 transition-colors hover:bg-white/5 group"
              >
                <div className="flex items-center gap-3">
                  {Icon && <Icon className="w-4 h-4 text-gray-400 group-hover:text-[#D4AF37]" />}
                  <span className="group-hover:text-white">{item.name}</span>
                </div>
                <span className="text-gray-500 transition-colors group-hover:text-[#D4AF37]">→</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
});

// ================= MOBILE COMPONENTS =================

// Mobile Menu Link
const MobileMenuLink = memo(({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `block py-2.5 text-base transition-colors ${isActive ? "text-[#D4AF37] font-semibold" : "text-gray-300 hover:text-white"}`
    }
  >
    {children}
  </NavLink>
));

// Mobile Dropdown
const MobileDropdown = memo(({ title, items, onClose }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(prev => !prev)}
        className="flex items-center justify-between w-full py-2.5 text-base text-gray-300 transition-colors hover:text-white"
      >
        {title}
        <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pl-4 mt-1 space-y-1 border-l border-white/10">
          {items.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={onClose}
              className="block py-2 text-sm text-gray-400 transition-colors hover:text-[#D4AF37]"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
});