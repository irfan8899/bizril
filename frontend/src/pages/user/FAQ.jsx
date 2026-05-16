import { useState } from "react";
import Footer from "../../components/Footer";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Bagaimana cara booking gedung di BizRIL?",
      answer:
        "Anda dapat memilih gedung melalui halaman layanan, kemudian klik 'Booking' dan ikuti proses yang tersedia hingga selesai.",
    },
    {
      question: "Apakah bisa melakukan survei lokasi terlebih dahulu?",
      answer:
        "Ya, Anda dapat mengajukan permintaan survei lokasi melalui fitur konsultasi atau custom request.",
    },
    {
      question: "Metode pembayaran apa saja yang tersedia?",
      answer:
        "Pembayaran dapat dilakukan melalui transfer bank atau metode lain yang tersedia pada sistem.",
    },
    {
      question: "Apakah bisa melakukan reschedule booking?",
      answer:
        "Bisa, selama masih sesuai dengan ketentuan dan jadwal yang tersedia.",
    },
    {
      question: "Apakah tersedia layanan custom event?",
      answer:
        "Ya, BizRIL menyediakan layanan custom untuk kebutuhan khusus seperti event besar, kerja sama, dan lainnya.",
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white">

      {/* HERO */}
      <div className="max-w-4xl px-6 mx-auto text-center py-28">

        <p className="text-xs tracking-[0.6em] text-gray-400 uppercase">
          BizRIL Help Center
        </p>

        <h1 className="mt-6 text-5xl font-semibold">
          Pertanyaan Umum
        </h1>

        <p className="mt-6 text-gray-500">
          Temukan jawaban atas pertanyaan yang sering diajukan terkait layanan BizRIL.
        </p>

      </div>

      {/* FAQ LIST */}
      <div className="max-w-3xl px-6 pb-32 mx-auto">

        {faqs.map((faq, i) => (
          <div
            key={i}
            className="py-6 border-b border-gray-200 cursor-pointer"
            onClick={() => toggle(i)}
          >

            {/* QUESTION */}
            <div className="flex items-center justify-between">

              <h3 className="text-base font-medium text-gray-900">
                {faq.question}
              </h3>

              <span className="text-xl text-gray-400">
                {openIndex === i ? "−" : "+"}
              </span>

            </div>

            {/* ANSWER */}
            {openIndex === i && (
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                {faq.answer}
              </p>
            )}

          </div>
        ))}

      </div>

      {/* CTA */}
      <div className="py-20 text-center bg-gray-50">

        <h2 className="text-2xl font-semibold">
          Masih punya pertanyaan?
        </h2>

        <p className="mt-3 text-gray-500">
          Tim kami siap membantu Anda kapan saja.
        </p>

        <button className="px-8 py-4 mt-6 transition border border-black rounded-full hover:bg-black hover:text-white">
          Hubungi Kami
        </button>

      </div>

      <Footer />
    </section>
  );
}