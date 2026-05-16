import { MessageCircle } from "lucide-react";

export default function CTAConsultation() {
  return (
    <section className="relative w-full py-36 overflow-hidden bg-gradient-to-b from-[#f9fafb] via-white to-[#f3f4f6]">

      {/* GOLD GLOW */}
      <div className="absolute left-[50%] top-[-100px] -translate-x-1/2 w-[400px] h-[400px] bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative max-w-6xl px-6 mx-auto">

        {/* PANEL */}
        <div className="relative p-12 md:p-16 overflow-hidden rounded-[32px] bg-white shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

          {/* TOP LINE */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[#D4AF37]"></div>

          {/* INNER GLOW */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.08),transparent_60%)]" />

          <div className="relative grid items-center gap-12 md:grid-cols-2">

            {/* LEFT */}
            <div>

              <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
                Konsultasi Layanan
              </p>

              <h2
                className="mt-6 text-3xl font-semibold leading-tight text-gray-900 md:text-4xl"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Diskusikan Kebutuhan
                <br /> Secara Profesional
              </h2>

              <p className="max-w-md mt-6 leading-relaxed text-gray-600">
                Tim BizRIL siap memberikan rekomendasi fasilitas,
                perencanaan penggunaan ruang, serta memastikan
                kebutuhan acara Anda terpenuhi dengan standar terbaik.
              </p>

            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-start gap-6 md:items-end">

              {/* BUTTON */}
              <button
                className="
                  flex items-center gap-3 px-8 py-4
                  bg-[#D4AF37] text-black font-semibold
                  rounded-full
                  hover:scale-105
                  hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)]
                  transition-all duration-300
                "
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi Tim
              </button>

              {/* SUBTEXT */}
              <p className="max-w-xs text-sm text-right text-gray-500">
                Respons cepat pada jam operasional untuk membantu kebutuhan Anda
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}