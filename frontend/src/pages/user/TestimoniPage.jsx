import Footer from "../../components/Footer";

export default function TestimoniPage() {
  const testimonials = [
    {
      name: "PT Artha Event Indonesia",
      role: "Event Organizer",
      text: "Kami menggunakan fasilitas BizRIL untuk beberapa event skala besar. Prosesnya profesional, cepat, dan sangat terorganisir.",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "CV Nusantara Kreatif",
      role: "Wedding Organizer",
      text: "Venue yang disediakan sangat representatif untuk acara formal maupun wedding. Tim BizRIL juga sangat responsif.",
      image: "https://i.pravatar.cc/150?img=45",
    },
    {
      name: "Bank Syariah Indonesia",
      role: "Corporate Client",
      text: "Kami menggunakan layanan BizRIL untuk kegiatan perusahaan. Sistemnya rapi dan transparan, sangat membantu koordinasi.",
      image: "https://i.pravatar.cc/150?img=32",
    },
    {
      name: "Dinas Pendidikan Lampung",
      role: "Instansi Pemerintah",
      text: "Fasilitas lengkap dan proses administrasi jelas. Cocok untuk kegiatan resmi berskala besar.",
      image: "https://i.pravatar.cc/150?img=22",
    },
    {
      name: "PT Global Seminar Indonesia",
      role: "Seminar Organizer",
      text: "Salah satu platform terbaik untuk booking venue kampus dengan standar profesional.",
      image: "https://i.pravatar.cc/150?img=18",
    },
  ];

  return (
    <section className="bg-[#fafafa]">

      {/* HERO */}
      <div className="max-w-5xl px-6 py-32 mx-auto text-center">

        <p className="text-xs tracking-[0.6em] text-gray-400 uppercase">
          Client Experience
        </p>

        <h1 className="mt-6 text-5xl font-semibold leading-tight">
          Dipercaya oleh Berbagai
          <br /> Institusi & Perusahaan
        </h1>

        <p className="max-w-xl mx-auto mt-6 text-gray-500">
          BizRIL telah digunakan oleh berbagai organisasi profesional
          untuk mendukung kegiatan berskala kecil hingga besar.
        </p>

      </div>

      {/* GRID */}
      <div className="max-w-6xl px-6 pb-32 mx-auto">

        <div className="grid gap-8 md:grid-cols-2">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-8 bg-white border border-gray-200 rounded-2xl
              hover:shadow-[0_15px_50px_rgba(0,0,0,0.08)]
              transition duration-500"
            >

              {/* TEXT */}
              <p className="leading-relaxed text-gray-600">
                “{t.text}”
              </p>

              {/* USER */}
              <div className="flex items-center gap-4 mt-8">

                <img
                  src={t.image}
                  className="object-cover w-12 h-12 rounded-full"
                />

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {t.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* TRUST BAR */}
      <div className="py-20 text-center bg-white border-t">

        <h2 className="text-2xl font-semibold">
          Lebih dari 100+ kegiatan telah diselenggarakan
        </h2>

        <p className="mt-3 text-gray-500">
          Digunakan oleh perusahaan, instansi, dan organisasi profesional.
        </p>

      </div>

      <Footer />
    </section>
  );
}