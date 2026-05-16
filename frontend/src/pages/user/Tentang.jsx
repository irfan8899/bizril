import rektorImg from "../../assets/images/Rektor.jpeg";
import pimpinanImg from "../../assets/images/pimpinan.png";
import Footer from "../../components/Footer";

export default function Tentang() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#f9fafb] to-[#f3f4f6]">

      {/* GLOBAL GLOW */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#0F1F1C]/10 blur-[140px]" />

      {/* ================= HERO ================= */}
      <div className="relative h-[440px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c"
          className="object-cover w-full h-full scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />

        <div className="absolute left-20 top-20 w-[300px] h-[300px] bg-[#D4AF37]/20 blur-[120px]" />

        <div className="absolute max-w-xl text-white bottom-20 left-16">
          <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
            UPT Pengembangan Bisnis
          </p>

          <h1
            className="mt-6 text-5xl font-semibold leading-tight md:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Tentang BizRIL
          </h1>

          <p className="mt-6 leading-relaxed text-gray-300">
            Mengelola aset dan layanan kampus dengan pendekatan profesional,
            modern, dan berorientasi pada nilai bisnis.
          </p>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl px-6 py-24 mx-auto">

        {/* ===== KATA PENGANTAR ===== */}
        <div className="grid items-center gap-20 md:grid-cols-2">

          <div>
            <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
              Kata Pengantar
            </p>

            <h2
              className="mt-6 text-4xl font-semibold leading-tight text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Pusat Pengembangan Bisnis
              <br /> UIN Raden Intan Lampung
            </h2>

            <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

            <p className="mt-6 leading-relaxed text-gray-600">
              Pusat Pengembangan Bisnis merupakan bagian dari implementasi
              Badan Layanan Umum (BLU) dalam pengelolaan aset kampus secara profesional.
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
              Unit ini berperan dalam mendorong kemandirian institusi melalui
              optimalisasi bisnis berbasis kampus.
            </p>

            {/* QUOTE */}
            <div className="relative mt-10 p-8 rounded-[28px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(212,175,55,0.1),transparent_60%)]" />

              <p className="relative italic text-gray-700">
                “Membangun branding dan optimalisasi aset merupakan langkah strategis
                dalam meningkatkan kemandirian institusi.”
              </p>

              <p className="relative mt-4 text-sm font-semibold text-gray-900">
                — Manajemen BizRIL
              </p>
            </div>
          </div>

          {/* FOTO */}
          <div className="flex justify-center gap-12">

            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#D4AF37]/10 blur-[60px] rounded-[28px]" />

                <img
                  src={rektorImg}
                  className="relative z-10 w-[220px] h-[300px] object-cover rounded-[24px] shadow-[0_25px_60px_rgba(0,0,0,0.25)] group-hover:scale-105 transition"
                />
              </div>

              <h3 className="mt-5 text-sm font-semibold text-gray-900">
                Prof. Wan Jamaluddin
              </h3>
              <p className="text-xs text-gray-500">Rektor</p>
            </div>

            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#D4AF37]/10 blur-[50px] rounded-[24px]" />

                <img
                  src={pimpinanImg}
                  className="relative z-10 w-[200px] h-[260px] object-cover rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] group-hover:scale-105 transition"
                />
              </div>

              <h3 className="mt-5 text-sm font-semibold text-gray-900">
                Dr. E. Evi Ekawati
              </h3>
              <p className="text-xs text-gray-500">Kepala UPT</p>
            </div>

          </div>
        </div>

        {/* ===== KEDUDUKAN ===== */}
        <div className="grid items-start gap-16 mt-32 md:grid-cols-2">

          <div>
            <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
              Struktur
            </p>

            <h2 className="mt-6 text-3xl font-semibold text-gray-900">
              Kedudukan Strategis UPT P2B
            </h2>

            <div className="w-16 h-[2px] bg-[#D4AF37] mt-6"></div>

            <p className="mt-6 leading-relaxed text-gray-600">
              Unit ini bertanggung jawab langsung kepada Rektor dalam pengelolaan bisnis kampus.
            </p>

            <div className="mt-8 p-6 bg-[#0F1F1C] text-white rounded-2xl shadow-xl">
              <p className="text-sm text-gray-300">
                Menghubungkan dunia akademik dengan industri melalui pengelolaan aset yang profesional.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {[
              "Pengembangan bisnis kampus",
              "Kemitraan strategis",
              "Optimalisasi aset",
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 transition bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
                  <p className="text-sm text-gray-700">{item}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ===== RUANG LINGKUP ===== */}
        <div className="mt-32 bg-[#0F1F1C] text-white p-14 rounded-[36px]">

          <h2 className="text-3xl font-semibold text-[#D4AF37]">
            Ruang Lingkup Layanan
          </h2>

          <div className="grid gap-6 mt-10 md:grid-cols-2">

            {[
              "Gedung & Ruangan",
              "Fasilitas Gedung",
              "Kantin",
              "Asrama",
              "Lapangan Olahraga",
              "Area Parkir",
              "Aset Lainnya",
              "Fasilitas Umum",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 transition border rounded-xl bg-white/5 border-white/10 hover:bg-white/10"
              >
                <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
                <p className="text-sm text-gray-300">{item}</p>
              </div>
            ))}

          </div>

        </div>

      </div>

      <Footer />
    </section>
  );
}