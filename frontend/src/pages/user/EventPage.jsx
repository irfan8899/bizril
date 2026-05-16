import { useEffect, useState } from "react";
import api from "../../services/api";
import Footer from "../../components/Footer";

export default function EventPage() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    api.get("/events/public")
      .then(res => setEvents(res.data))
      .catch(console.error);
  }, []);

  const filtered =
    filter === "ALL"
      ? events
      : events.filter(e => e.type === filter);

  const featured = filtered[0];

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <section className="bg-[#020617] text-white">

      {/* ================= HERO ================= */}
      <div className="relative h-[520px] overflow-hidden">

        <img
          src={featured ? `http://localhost:5000${featured.image}` : "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"}
          className="object-cover w-full h-full scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

        <div className="absolute bottom-16 left-16 max-w-2xl">

          <p className="text-xs tracking-[0.4em] text-[#D4AF37] uppercase">
            BizRIL Premium Event
          </p>

          <h1 className="mt-4 text-5xl font-bold leading-tight">
            {featured?.title || "Event & Aktivitas Kampus"}
          </h1>

          <p className="mt-4 text-gray-300">
            {featured?.description || "Platform event profesional untuk mahasiswa dan instansi."}
          </p>

          <div className="mt-6 flex gap-4 text-sm text-gray-300">
            <span> {formatDate(featured?.date)}</span>
            <span> {featured?.location}</span>
          </div>

        </div>
      </div>

      {/* ================= FILTER ================= */}
      <div className="max-w-6xl mx-auto px-6 mt-12">

        <div className="flex gap-3 bg-white/5 backdrop-blur-xl p-2 rounded-full w-fit">

          {["ALL", "EVENT", "BERITA"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-5 py-2 rounded-full text-sm transition ${
                filter === item
                  ? "bg-[#D4AF37] text-black"
                  : "text-gray-300 hover:bg-white/10"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      {/* ================= GRID ================= */}
      <div className="max-w-6xl mx-auto px-6 py-20">

        {filtered.length === 0 ? (
          <p className="text-center text-gray-400">
            Belum ada data
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {filtered.map((e) => (
              <div
                key={e.id}
                className="group bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:scale-[1.02] transition duration-300"
              >

                <div className="overflow-hidden">
                  <img
                    src={`http://localhost:5000${e.image}`}
                    className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-5 space-y-3">

                  <span className="text-xs text-[#D4AF37] uppercase">
                    {e.type}
                  </span>

                  <h3 className="font-semibold text-lg line-clamp-2">
                    {e.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {formatDate(e.date)}
                  </p>

                  <p className="text-sm text-gray-500 line-clamp-2">
                    {e.description}
                  </p>

                  <button className="mt-3 text-sm text-white border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition">
                    Lihat Detail
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* ================= TRUST ================= */}
      <div className="py-24 text-center bg-gradient-to-b from-transparent to-black">

        <h2 className="text-3xl font-semibold">
          100+ Event Profesional
        </h2>

        <p className="mt-3 text-gray-400">
          Dipercaya oleh mahasiswa, instansi, dan organisasi besar.
        </p>

      </div>

      <Footer />
    </section>
  );
}