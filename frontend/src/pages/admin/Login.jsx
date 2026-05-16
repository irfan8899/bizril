import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import API from "../../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/admin/dashboard";

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/admin/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate(from, { replace: true });
    } catch (err) {
      alert("Login gagal!");
    }
  };

  return (
    <div className="min-h-screen bg-[#071a16] flex items-center justify-center px-6">

      {/* GLOW EFFECT */}
      <div className="absolute w-[400px] h-[400px] bg-[#00b0f0]/10 blur-[140px] rounded-full top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[350px] h-[350px] bg-[#C9A86A]/10 blur-[140px] rounded-full bottom-[-100px] right-[-100px]"></div>

      {/* CARD */}
      <div className="relative w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-white">
            Admin Login
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Masuk ke dashboard BizRIL
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              placeholder="admin@email.com"
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A86A] transition"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A86A] transition"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-3 mt-4 bg-[#C9A86A] text-black font-semibold rounded-xl hover:scale-[1.02] hover:shadow-lg transition"
          >
            Masuk
          </button>

        </form>

        {/* FOOTER */}
        <p className="mt-6 text-xs text-center text-gray-500">
          © BizRIL Admin Panel
        </p>

      </div>
    </div>
  );
}