import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      q: "Bagaimana cara melakukan booking fasilitas?",
      a: "Anda dapat melakukan booking langsung melalui platform BizRIL dengan memilih fasilitas, menentukan jadwal, dan mengunggah bukti pembayaran.",
    },
    {
      q: "Apakah tersedia untuk umum atau hanya internal kampus?",
      a: "Layanan BizRIL tersedia untuk umum, baik individu, instansi, maupun perusahaan yang membutuhkan fasilitas profesional.",
    },
    {
      q: "Apakah bisa booking untuk acara besar?",
      a: "Ya, kami menyediakan fasilitas untuk berbagai skala acara mulai dari meeting kecil hingga event berskala besar.",
    },
    {
      q: "Bagaimana sistem pembayaran dilakukan?",
      a: "Pembayaran dilakukan secara transparan melalui sistem yang telah terintegrasi, dengan konfirmasi otomatis dari admin.",
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section className="relative w-full py-32 overflow-hidden bg-gradient-to-b from-[#f9fafb] via-white to-[#f3f4f6]">

      {/* GOLD GLOW */}
      <div className="absolute left-[50%] top-[0] -translate-x-1/2 w-[400px] h-[400px] bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative max-w-4xl px-6 mx-auto">

        {/* HEADER */}
        <div className="mb-16 text-center">
          <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
            FAQ
          </p>

          <h2
            className="mt-4 text-3xl font-semibold text-gray-900 md:text-4xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mt-6"></div>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">

          {faqs.map((item, i) => {
            const isOpen = i === active;

            return (
              <div
                key={i}
                onClick={() => setActive(isOpen ? null : i)}
                className={`
                  border rounded-2xl p-6 cursor-pointer transition-all duration-300
                  ${isOpen
                    ? "bg-[#0F1F1C] text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]"
                    : "bg-white hover:shadow-md"
                  }
                `}
              >

                {/* QUESTION */}
                <div className="flex items-center justify-between">

                  <h3 className="font-medium">
                    {item.q}
                  </h3>

                  <span className="text-xl">
                    {isOpen ? "−" : "+"}
                  </span>

                </div>

                {/* ANSWER */}
                <div
                  className={`
                    overflow-hidden transition-all duration-500
                    ${isOpen ? "max-h-40 mt-4 opacity-100" : "max-h-0 opacity-0"}
                  `}
                >
                  <p className={`${isOpen ? "text-gray-300" : "text-gray-500"} text-sm`}>
                    {item.a}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}