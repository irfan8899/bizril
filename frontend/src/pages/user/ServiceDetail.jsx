import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [units, setUnits] = useState([]);
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================= LOAD DATA =================
  const load = async () => {
    try {
      setLoading(true);

      const [resService, resUnit] = await Promise.all([
        api.get("/services/public"),
        api.get("/units/public", {
          params: { serviceId: id }
        })
      ]);

      const selected = resService.data.find(s => s.id == id);
      setService(selected);
      setUnits(resUnit.data);

    } catch (err) {
      console.error("Gagal ambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const isGedung =
    service?.name?.toLowerCase().includes("ballroom") ||
    service?.name?.toLowerCase().includes("gsg");

  const isHourly = service?.rentType === "HOURLY";

  const handleClick = (u) => {
    navigate(`/booking?serviceId=${id}&unitId=${u.id}`);
  };

  const renderStatus = (status) => {
    const base = "px-2 py-1 text-xs rounded-full text-white";

    if (status === "AVAILABLE")
      return <span className={`${base} bg-green-500`}>Available</span>;

    // if (status === "BOOKED")
    //   return <span className={`${base} bg-red-500`}>Booked</span>;

    if (status === "MAINTENANCE")
      return <span className={`${base} bg-gray-500`}>Maintenance</span>;
  };

  if (loading) {
    return (
      <div className="p-20 text-center text-gray-400 animate-pulse">
        Loading unit...
      </div>
    );
  }

  return (
  <div className="min-h-screen text-white bg-[#071a16] relative overflow-hidden">

    {/* 🔥 BACKGROUND LUXURY */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#071a16] via-[#0b2a24] to-[#02110e]" />
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.15),transparent_60%)]" />

    <div className="relative max-w-6xl px-6 py-20 mx-auto">

      {/* ================= HEADER ================= */}
      <div className="mb-16">

        <p className="text-xs tracking-[0.4em] text-[#D4AF37] uppercase">
          Layanan
        </p>

        <h1 className="mt-3 text-4xl font-semibold">
          {service?.name || "Pilih Unit"}
        </h1>

        <p className="mt-3 text-sm text-gray-400">
          {isHourly && " Pembayaran full (langsung konfirmasi)"}
          {isGedung && " Bisa bayar DP atau full"}
          {!isHourly && !isGedung && "💳 Pembayaran fleksibel"}
        </p>

        <div className="flex items-center justify-between mt-6">

          <p className="text-sm text-gray-400">
            {units.length} unit tersedia
          </p>

          <button
            onClick={() => navigate(-1)}
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Kembali
          </button>

        </div>
      </div>

      {/* ================= GRID ================= */}
      <div className="grid gap-8 md:grid-cols-3">

        {units.map(u => (
          <div
            key={u.id}
            className="
              group overflow-hidden rounded-2xl
              bg-white/5 border border-white/10 backdrop-blur-xl
              transition duration-500
              hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(0,0,0,0.6)]
            "
          >

            {/* IMAGE */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={
                  u.images?.[0]?.imageUrl
                    ? `http://localhost:5000${u.images[0].imageUrl}`
                    : "https://images.unsplash.com/photo-1503428593586-e225b39bddfe"
                }
                className="object-cover w-full h-full transition duration-700 group-hover:scale-110 brightness-90"
              />

              {/* overlay cinematic */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* rent type */}
              <div className="absolute px-3 py-1 text-xs bg-black/60 rounded-full top-3 left-3">
                {service?.rentType}
              </div>

              {/* status */}
              <div className="absolute top-3 right-3">
                {renderStatus(u.status)}
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-5">

              <h2 className="text-lg font-semibold">
                {u.name}
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                👥 {u.capacity || "-"} orang
              </p>

              <p className="mt-3 text-lg font-semibold text-[#D4AF37]">
                Rp {Number(u.price).toLocaleString()}
              </p>

              {/* ACTION */}
              <div className="flex gap-2 mt-5">

                <button
                  onClick={() => navigate(`/unit/${u.id}`)}
                  className="w-1/2 py-2 text-sm border border-white/10 rounded-xl hover:bg-white/10 transition"
                >
                  Detail
                </button>

                <button
                  onClick={() => handleClick(u)}
                  className="
                    w-1/2 py-2 text-sm rounded-xl
                    bg-[#D4AF37] text-black font-semibold
                    hover:scale-[1.05] transition
                  "
                >
                  Booking
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  </div>
);
}