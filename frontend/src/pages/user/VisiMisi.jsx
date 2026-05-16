
import uinImg from "../../assets/images/uin.jpg";

export default function VisiMisi() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0F1F1C] via-[#0b1a18] to-black text-white">

      {/* GLOBAL GLOW */}
      <div className="absolute left-[-120px] top-[-80px] w-[350px] h-[350px] bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute right-[-100px] bottom-[-80px] w-[300px] h-[300px] bg-[#D4AF37]/10 blur-[120px]" />

      {/* CONTENT */}
      <div className="relative grid min-h-screen md:grid-cols-2">

        {/* ================= LEFT IMAGE ================= */}
        <div className="relative h-[420px] md:h-auto">

          <img
            src={uinImg}
            alt="UIN Raden Intan Lampung"
            className="object-cover w-full h-full scale-105"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          {/* GOLD LIGHT */}
          <div className="absolute left-10 top-20 w-[250px] h-[250px] bg-[#D4AF37]/20 blur-[120px]" />

          {/* QUOTE */}
          <div className="absolute bottom-10 left-10 max-w-sm p-6 rounded-[24px] bg-white/10 backdrop-blur-md border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

            <p className="text-sm leading-relaxed text-gray-200">
              Pusat Pengembangan Bisnis dibentuk untuk mewujudkan
              penyelenggaraan bisnis yang profesional, mandiri,
              dan berkelanjutan guna meningkatkan pendapatan
              serta kualitas pengelolaan aset kampus.
            </p>

          </div>

        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="flex flex-col justify-center px-8 py-20 md:px-16">

          {/* VISI */}
          <div>
            <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
              Visi
            </p>

            <h2
              className="mt-6 text-4xl font-semibold leading-tight md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Visi
            </h2>

            <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

            <p className="max-w-lg mt-6 leading-relaxed text-gray-300">
              Menjadi pusat pengembangan bisnis berbasis kampus yang unggul,
              profesional, dan berdaya saing dalam pengelolaan aset serta
              layanan berbasis nilai-nilai Islam dan transformasi teknologi.
            </p>
          </div>

          {/* MISI */}
          <div className="mt-16">

            <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
              Misi
            </p>

            <h2
              className="mt-6 text-4xl font-semibold leading-tight md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Misi
            </h2>

            <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

            <div className="mt-10 space-y-5">

              {[
                "Mengembangkan unit bisnis kampus yang profesional dan berkelanjutan",
                "Meningkatkan nilai ekonomi aset melalui pengelolaan optimal",
                "Mewujudkan tata kelola yang transparan dan akuntabel",
                "Memperkuat kolaborasi dengan mitra strategis",
                "Mengembangkan SDM unggul di bidang bisnis dan manajemen",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-5 transition-all duration-300 border rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 hover:-translate-y-1"
                >

                  {/* NUMBER */}
                  <div className="flex items-center justify-center w-9 h-9 text-sm font-semibold text-black rounded-full bg-[#D4AF37]">
                    {i + 1}
                  </div>

                  {/* TEXT */}
                  <p className="text-sm leading-relaxed text-gray-300">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    
    </section>
  );
}