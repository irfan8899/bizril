import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function LocationAndSteps() {
  const steps = [
    {
      title: "Pilih Layanan",
      desc: "Tentukan fasilitas yang sesuai dengan kebutuhan kegiatan Anda.",
    },
    {
      title: "Tentukan Jadwal",
      desc: "Cek ketersediaan secara real-time dan lakukan pemesanan.",
    },
    {
      title: "Konfirmasi Pembayaran",
      desc: "Selesaikan proses booking melalui sistem yang terintegrasi.",
    },
  ];

  return (
    <section className="relative w-full py-35 overflow-hidden bg-[#0b1220] text-white">

      {/* SOFT GLOW */}
      <div className="absolute left-[-150px] top-[100px] w-[400px] h-[400px] bg-[#C9A86A]/10 blur-[160px] rounded-full"></div>
      <div className="absolute right-[-120px] bottom-[50px] w-[350px] h-[350px] bg-white/5 blur-[140px] rounded-full"></div>

      {/* GRID TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative grid items-start max-w-6xl gap-24 px-6 mx-auto lg:grid-cols-2">

        {/* ================= LEFT ================= */}
        <div>

          <p className="text-xs tracking-[0.5em] text-gray-500 uppercase">
            Lokasi
          </p>

          <h2
            className="mt-6 text-4xl font-semibold leading-tight md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Lokasi Strategis
            <br /> di Lingkungan Kampus
          </h2>

          <div className="w-16 h-[2px] bg-[#C9A86A] mt-6"></div>

          <p className="max-w-md mt-6 leading-relaxed text-gray-400">
            Fasilitas BizRIL berada di kawasan UIN Raden Intan Lampung,
            dengan akses yang mudah serta mendukung berbagai kegiatan
            profesional dan institusi.
          </p>

          {/* MAP CARD */}
          <div className="relative mt-12 overflow-hidden border rounded-3xl border-white/10 group">

            <iframe
              title="UIN Raden Intan Lampung"
              src="https://www.google.com/maps?q=UIN+Raden+Intan+Lampung&output=embed"
              className="w-full h-[340px] border-0 grayscale group-hover:grayscale-0 transition duration-700"
              loading="lazy"
            ></iframe>

            {/* overlay depth */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 to-transparent"></div>

          </div>

          {/* ADDRESS */}
          <div className="flex items-center gap-2 mt-5 text-sm text-gray-400">
            <MapPin className="w-4 h-4 text-[#C9A86A]" />
            UIN Raden Intan Lampung, Bandar Lampung
          </div>

          <a
            href="https://www.google.com/maps?q=UIN+Raden+Intan+Lampung"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-sm text-gray-500 transition hover:text-white"
          >
            Lihat di Google Maps →
          </a>

        </div>

        {/* ================= RIGHT ================= */}
        <div>

          <p className="text-xs tracking-[0.5em] text-gray-500 uppercase">
            Proses
          </p>

          <h2
            className="mt-6 text-4xl font-semibold leading-tight md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Proses Booking
            <br /> yang Terstruktur
          </h2>

          <div className="w-16 h-[2px] bg-[#C9A86A] mt-6"></div>

          {/* TIMELINE */}
          <div className="relative mt-14">

            {/* LINE */}
            <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>

            <div className="space-y-12">

              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative pl-12 group"
                >

                  {/* DOT */}
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center bg-[#0b1220] group-hover:border-[#C9A86A] transition">
                    <div className="w-2 h-2 bg-white rounded-full group-hover:bg-[#C9A86A] transition"></div>
                  </div>

                  {/* NUMBER */}
                  <p className="mb-1 text-xs text-gray-500">
                    0{index + 1}
                  </p>

                  <h3 className="text-lg font-semibold text-white group-hover:text-[#C9A86A] transition">
                    {step.title}
                  </h3>

                  <p className="max-w-sm mt-2 text-sm leading-relaxed text-gray-400">
                    {step.desc}
                  </p>

                </div>
              ))}

            </div>
          </div>

          {/* CTA */}
          <div className="mt-16">

            <Link
              to="/layanan"
              className="inline-flex items-center gap-3 px-10 py-4 text-black transition duration-300 bg-[#C9A86A] rounded-full hover:scale-105 hover:shadow-[0_10px_40px_rgba(201,168,106,0.4)]"
            >
              Mulai Booking →
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}