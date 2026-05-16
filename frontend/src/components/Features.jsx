export default function Features() {
  const items = [
    {
      title: "Booking Online Cepat",
      desc: "Pilih layanan dan booking hanya dalam beberapa klik."
    },
    {
      title: "DP & Pelunasan Otomatis",
      desc: "Ballroom dan GSG bisa DP dulu, pelunasan H-14 otomatis."
    },
    {
      title: "Verifikasi Admin Real-Time",
      desc: "Pembayaran diverifikasi langsung oleh admin kampus."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          Kenapa Pakai BizRIL?
        </h2>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {items.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl shadow hover:shadow-xl transition border"
            >
              <h3 className="text-xl font-semibold text-green-700">
                {f.title}
              </h3>
              <p className="mt-3 text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
