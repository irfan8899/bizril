import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function LayananDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [units, setUnits] = useState([]);

  useEffect(() => {
    load();
  }, [id]);

  const load = async () => {
    try {
      const resService = await api.get("/services/public");
      const selected = resService.data.find(s => s.id == id);
      setService(selected);

      const resUnit = await api.get(`/units/public?serviceId=${id}`);
      setUnits(resUnit.data);

    } catch (err) {
      console.error(err);
    }
  };

  if (!service) {
    return <p className="p-10 text-center">Loading...</p>;
  }

  // 🔥 DETEKSI TIPE
  const isGedung =
    service.name?.toLowerCase().includes("ballroom") ||
    service.name?.toLowerCase().includes("gsg");

  return (
    <section className="w-full bg-white">

      {/* ================= HERO ================= */}
      <div className="relative h-[420px] overflow-hidden">

        <img
          src={
            service.image
              ? `http://localhost:5000${service.image}`
              : "https://images.unsplash.com/photo-1503428593586-e225b39bddfe"
          }
          className="object-cover w-full h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        <div className="absolute max-w-xl text-white bottom-16 left-10">

          <p className="text-xs tracking-[0.5em] text-[#D4AF37] uppercase">
            {service.category || "Layanan"}
          </p>

          <h1
            className="mt-4 text-4xl font-semibold md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            {service.name}
          </h1>

          <p className="mt-4 text-gray-300">
            {service.description || "Layanan profesional untuk kebutuhan Anda."}
          </p>

          {/* 🔥 INFO FLOW */}
          <div className="mt-4 text-sm text-gray-200">
            {service.rentType === "HOURLY" && (
              <p>⚡ Pembayaran: Full (langsung konfirmasi)</p>
            )}
            {isGedung && (
              <p>💰 Pembayaran: DP atau Full tersedia</p>
            )}
            {service.rentType !== "HOURLY" && !isGedung && (
              <p>💳 Pembayaran fleksibel (DP / Full)</p>
            )}
          </div>

        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="px-6 py-20 mx-auto max-w-7xl">

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-semibold text-gray-900">
            Pilihan Unit
          </h2>

          <p className="text-sm text-gray-400">
            {units.length} tersedia
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-3">

          {units.map((unit) => (
            <div
              key={unit.id}
              className="overflow-hidden transition duration-300 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-2"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={
                    unit.images?.[0]
                      ? `http://localhost:5000${unit.images[0].imageUrl}`
                      : "https://images.unsplash.com/photo-1503428593586-e225b39bddfe"
                  }
                  className="object-cover w-full h-full transition duration-500 hover:scale-105"
                />

                {/* TAG */}
                <div className="absolute px-3 py-1 text-xs text-white bg-black rounded-full top-3 left-3">
                  {service.rentType}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3 className="text-lg font-semibold text-gray-900">
                  {unit.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Kapasitas: {unit.capacity || "-"} orang
                </p>

                {/* PRICE */}
                <p className="mt-3 text-lg font-semibold text-gray-900">
                  Rp {unit.price.toLocaleString()}
                </p>

                {/* INFO PAYMENT */}
                <div className="mt-2 text-xs text-gray-400">
                  {service.rentType === "HOURLY" && "Full payment only"}
                  {isGedung && "DP tersedia"}
                </div>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    navigate(`/booking?serviceId=${id}&unitId=${unit.id}`)
                  }
                  className="
                    w-full mt-4 py-2.5 rounded-xl
                    bg-black text-white text-sm font-medium
                    hover:bg-gray-800 transition
                  "
                >
                  Booking Sekarang
                </button>

              </div>

            </div>
          ))}

        </div>

        {/* EMPTY */}
        {units.length === 0 && (
          <p className="mt-10 text-center text-gray-400">
            Belum ada unit tersedia
          </p>
        )}

      </div>

    </section>
  );
}