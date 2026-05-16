import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../services/api";
import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowRightIcon,
  BuildingOfficeIcon,
  SparklesIcon,
  CheckCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function LoginUser() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Popup state
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success"); // success, error, info
  const [userName, setUserName] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  // Auto hide popup after 3 seconds
  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        setShowPopup(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  // Load saved email if remember me
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const showNotification = (message, type = "success") => {
    setPopupMessage(message);
    setPopupType(type);
    setShowPopup(true);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      showNotification("Email dan password wajib diisi", "error");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // Save to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "USER");
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Remember me
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      // Trigger navbar update
      window.dispatchEvent(new Event("login"));

      // Get user name for welcome message
      const name = res.data.user?.name || "User";
      setUserName(name);
      
      // Show success popup
      showNotification(`Selamat datang kembali, ${name}! 🎉`, "success");

      // Redirect after popup (delay 1.5 detik biar popup kebaca)
      setTimeout(() => {
        navigate(from);
      }, 1500);

    } catch (err) {
      const message = err.response?.data?.message || "Login gagal. Periksa email dan password Anda.";
      showNotification(message, "error");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      
      {/* SUCCESS/ERROR POPUP NOTIFICATION */}
      {showPopup && (
        <div className="fixed z-50 top-6 right-6 animate-slide-in">
          <div className={`flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl backdrop-blur-md border ${
            popupType === "success" 
              ? "bg-green-500/20 border-green-500/50" 
              : popupType === "error"
              ? "bg-red-500/20 border-red-500/50"
              : "bg-blue-500/20 border-blue-500/50"
          }`}>
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              popupType === "success" ? "bg-green-400" : 
              popupType === "error" ? "bg-red-400" : "bg-blue-400"
            }`} />
            
            {popupType === "success" && (
              <CheckCircleIcon className="w-5 h-5 text-green-400" />
            )}
            
            <span className="text-sm text-white">{popupMessage}</span>
            
            <button 
              onClick={() => setShowPopup(false)}
              className="text-gray-400 transition-colors hover:text-white"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen lg:grid lg:grid-cols-2">
        
        {/* LEFT SIDE - Hero Image */}
        <div className="relative hidden overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80"
            alt="BizRIL Platform"
            className="object-cover w-full h-full"
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          
          <div className="absolute max-w-md bottom-16 left-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border rounded-full bg-white/10 backdrop-blur-sm border-white/20">
              <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">
                BizRIL Platform
              </span>
            </div>
            
            <h1 className="text-4xl font-bold text-white lg:text-5xl">
              Layanan
              <br />
              <span className="text-[#D4AF37]">Profesional</span>
            </h1>
            
            <p className="mt-4 text-gray-300">
              Sistem pemesanan fasilitas premium untuk kebutuhan event,
              institusi, dan penggunaan profesional.
            </p>
            
            <div className="flex items-center gap-4 mt-6">
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
              <p className="text-sm text-gray-400">Akses 24/7</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Login Form */}
        <div className="flex items-center justify-center px-6 py-12 lg:px-8">
          <div className="w-full max-w-md">
            
            {/* Logo/Brand */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#C59B27]/10 mb-4">
                <BuildingOfficeIcon className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Selamat Datang</h2>
              <p className="mt-2 text-gray-400">Masuk ke akun BizRIL Anda</p>
              <div className="w-12 h-[2px] bg-[#D4AF37] mx-auto mt-4" />
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <EnvelopeIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    type="email"
                    placeholder="admin@bizril.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <LockClosedIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute text-gray-500 transition-colors -translate-y-1/2 right-3 top-1/2 hover:text-gray-300"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#D4AF37] focus:ring-[#D4AF37] focus:ring-offset-0"
                  />
                  <span className="text-sm text-gray-400">Ingat saya</span>
                </label>
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm text-[#D4AF37] hover:underline transition-colors"
                >
                  Lupa password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full py-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-black font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/30 disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 rounded-full border-black/30 animate-spin border-t-black" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      Masuk
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-400">
                Belum punya akun?{" "}
                <button
                  onClick={() => navigate("/register")}
                  className="text-[#D4AF37] font-medium hover:underline transition-colors"
                >
                  Daftar sekarang
                </button>
              </p>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 text-gray-500 bg-transparent">atau</span>
              </div>
            </div>

            {/* Demo Account Info */}
            <div className="p-4 border rounded-xl bg-white/5 border-white/10">
              <p className="text-xs text-center text-gray-500">
                <span className="text-[#D4AF37]">Info:</span> Gunakan akun demo untuk mencoba
              </p>
              <p className="mt-1 text-xs text-center text-gray-500">
                Email: user@example.com | Password: password123
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}