export default function Steps() {
  const steps = [
    "Pilih layanan yang tersedia",
    "Isi form booking sesuai kebutuhan",
    "Upload DP / Pelunasan",
    "Booking dikonfirmasi admin"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          Cara Booking di BizRIL
        </h2>

        <div className="mt-12 grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-white shadow hover:scale-105 transition"
            >
              <p className="text-green-600 font-bold text-lg">
                Step {i + 1}
              </p>
              <p className="mt-2 text-gray-700">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
