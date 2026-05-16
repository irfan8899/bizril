import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowRightIcon,
  SparklesIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

export default function RegisterUser() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const navigate = useNavigate();

  // Validasi form
  const validateForm = () => {
    const newErrors = {};
    
    if (!form.name.trim()) {
      newErrors.name = "Nama lengkap wajib diisi";
    } else if (form.name.length < 3) {
      newErrors.name = "Nama minimal 3 karakter";
    }
    
    if (!form.email) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email tidak valid";
    }
    
    if (!form.phone) {
      newErrors.phone = "Nomor HP wajib diisi";
    } else if (!/^[0-9]{10,13}$/.test(form.phone)) {
      newErrors.phone = "Nomor HP harus 10-13 digit angka";
    }
    
    if (!form.password) {
      newErrors.password = "Password wajib diisi";
    } else if (form.password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }
    
    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi password tidak sesuai";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      alert("Register berhasil! Silakan login.");
      navigate("/login");

    } catch (err) {
      const message = err.response?.data?.message || "Register gagal. Silakan coba lagi.";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const password = form.password;
    if (!password) return 0;
    
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    return Math.min(strength, 5);
  };

  const passwordStrength = getPasswordStrength();
  const strengthLabels = ["", "Lemah", "Cukup", "Sedang", "Kuat", "Sangat Kuat"];
  const strengthColors = ["", "bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-emerald-500"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex min-h-screen lg:grid lg:grid-cols-2">
        
        {/* LEFT SIDE - Hero Image */}
        <div className="relative hidden overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=80"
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
              Daftar Akun
              <br />
              <span className="text-[#D4AF37]">Profesional</span>
            </h1>
            
            <p className="mt-4 text-gray-300">
              Bergabung untuk mengakses layanan pemesanan fasilitas premium
              dengan sistem yang profesional dan terintegrasi.
            </p>
            
            <div className="flex items-center gap-4 mt-6">
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
              <p className="text-sm text-gray-400">Gratis & Mudah</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Register Form */}
        <div className="flex items-center justify-center px-6 py-12 lg:px-8">
          <div className="w-full max-w-md">
            
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#C59B27]/10 mb-4">
                <UserIcon className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h2 className="text-2xl font-bold text-white">Buat Akun Baru</h2>
              <p className="mt-2 text-gray-400">Daftar untuk mulai menggunakan BizRIL</p>
              <div className="w-12 h-[2px] bg-[#D4AF37] mx-auto mt-4" />
            </div>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <UserIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${
                      errors.name && touched.name ? "border-red-500" : "border-white/10"
                    }`}
                  />
                </div>
                {errors.name && touched.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <EnvelopeIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${
                      errors.email && touched.email ? "border-red-500" : "border-white/10"
                    }`}
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Nomor WhatsApp
                </label>
                <div className="relative">
                  <PhoneIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="081234567890"
                    value={form.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${
                      errors.phone && touched.phone ? "border-red-500" : "border-white/10"
                    }`}
                  />
                </div>
                {errors.phone && touched.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <LockClosedIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${
                      errors.password && touched.password ? "border-red-500" : "border-white/10"
                    }`}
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
                
                {/* Password Strength Indicator */}
                {form.password && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${strengthColors[passwordStrength]} transition-all duration-300`}
                          style={{ width: `${(passwordStrength / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        {strengthLabels[passwordStrength]}
                      </span>
                    </div>
                  </div>
                )}
                {errors.password && touched.password && (
                  <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <LockClosedIcon className="absolute w-5 h-5 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all ${
                      errors.confirmPassword && touched.confirmPassword ? "border-red-500" : "border-white/10"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute text-gray-500 transition-colors -translate-y-1/2 right-3 top-1/2 hover:text-gray-300"
                  >
                    {showConfirmPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full py-3 mt-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-black font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/30 disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 rounded-full border-black/30 animate-spin border-t-black" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      Daftar
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-400">
                Sudah punya akun?{" "}
                <button
                  onClick={() => navigate("/login")}
                  className="text-[#D4AF37] font-medium hover:underline transition-colors"
                >
                  Login di sini
                </button>
              </p>
            </div>

            {/* Terms & Privacy */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                Dengan mendaftar, Anda menyetujui{' '}
                <a href="#" className="text-[#D4AF37] hover:underline">Syarat & Ketentuan</a>{' '}
                dan{' '}
                <a href="#" className="text-[#D4AF37] hover:underline">Kebijakan Privasi</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}