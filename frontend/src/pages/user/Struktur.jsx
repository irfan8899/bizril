
export default function StrukturBanner() {
  return (
    <section className="relative w-full h-[100vh] overflow-hidden">

      {/* IMAGE (GANTI SESUKA LU) */}
      <img
        src="/images/st.png"
        alt="Struktur Organisasi"
        className="absolute inset-0 object-cover w-full h-full"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/20 to-black/20"></div>

      {/* GOLD GLOW */}
      <div className="absolute left-[20%] top-[30%] w-[300px] h-[300px] bg-[#D4AF37]/20 blur-[120px]"></div>

      {/* CONTENT */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-20">

        <div className="max-w-xl text-white">

          {/* <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
            BizRIL Organization
          </p>

          <h1
            className="mt-6 text-4xl font-semibold leading-tight md:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Struktur Organisasi
          </h1>

          <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

          <p className="mt-6 leading-relaxed text-gray-300">
            Struktur kepemimpinan dan tim profesional dalam mendukung
            pengelolaan layanan bisnis secara terintegrasi.
          </p> */}

        </div>

      </div>
    </section>
  );
}