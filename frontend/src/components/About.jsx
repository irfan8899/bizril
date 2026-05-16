import pimpinanImg from "../assets/images/pimpinan.png";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full py-24 overflow-hidden text-gray-900 bg-white">

      {/* 🔥 TRANSISI DARI ATAS (DARK → WHITE)
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#0F1F1C] to-white" /> */}

      {/* LIGHT GLOW HALUS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.08),transparent_60%)]" />

      <div className="relative grid items-center gap-12 px-6 mx-auto max-w-7xl md:grid-cols-2">

        {/* LEFT */}
        <div className="relative flex justify-center">

          {/* SHADOW */}
          <div className="absolute bottom-0 w-[260px] h-[50px] bg-black/20 blur-2xl rounded-full"></div>

          <img
            src={pimpinanImg}
            alt="Pimpinan"
            className="relative z-10 h-[420px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
          />

          {/* NAME CARD */}
          <div className="absolute bottom-0 px-5 py-3 border border-gray-200 shadow left-6 bg-white/80 backdrop-blur-md rounded-xl">

            <p className="text-sm font-semibold text-gray-900">
              Dr. E. Evi Ekawati, S.E., M.Si.
            </p>

            <div className="w-8 h-[2px] bg-[#D4AF37] my-2"></div>

            <p className="text-xs text-gray-500">
              Kepala UPT Pengembangan Bisnis <br />
              UIN Raden Intan Lampung
            </p>
          </div>

        </div>

        {/* RIGHT */}
        <div>

          <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
            Tentang Kami
          </p>

          <h1
            className="mt-6 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Standar Baru
            <br /> Layanan Bisnis
          </h1>

          <p className="max-w-lg mt-5 text-gray-600">
            Kami menghadirkan layanan bisnis premium dengan pendekatan profesional,
            terpercaya, dan berorientasi pada kualitas terbaik.
          </p>

          <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

          <div className="max-w-md mt-6 space-y-3 text-gray-500">
            <p>
              Setiap layanan dirancang untuk memberikan pengalaman terbaik bagi klien,
              mulai dari perencanaan hingga eksekusi.
            </p>
            <p>
              Dengan standar tinggi dan tim profesional, kami menjadi partner terpercaya
              dalam berbagai kebutuhan bisnis dan event.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">

            <button
              onClick={() => navigate("/layanan")}
              className="px-7 py-3 bg-[#D4AF37] text-black rounded-xl font-semibold
              hover:scale-105 hover:shadow-[0_10px_30px_rgba(212,175,55,0.4)]
              transition-all duration-300"
            >
              Jelajahi Layanan
            </button>

            <button
              onClick={() => navigate("/tentang")}
              className="py-3 transition border border-gray-300 px-7 rounded-xl hover:bg-gray-100"
            >
              Pelajari Lebih Lanjut
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}