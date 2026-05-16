import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function UnitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [unit, setUnit] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // ================= LOAD UNIT =================
  useEffect(() => {
    api.get("/units/public")
      .then(res => {
        const data = res.data.find(u => String(u.id) === String(id));
        setUnit(data);
      });
  }, [id]);

  // ================= HANDLE BOOKING =================
  const handleBooking = () => {
    navigate(`/booking?serviceId=${unit.serviceId}&unitId=${unit.id}`);
  };

  if (!unit) return <p className="p-10 text-center text-white">Loading...</p>;

  return (
    <section className="min-h-screen bg-[#071a16] text-white">

      <div className="max-w-6xl px-6 py-20 mx-auto grid md:grid-cols-2 gap-12">

        {/* ================= IMAGE ================= */}
        <div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src={
                unit.images?.length > 0
                  ? `http://localhost:5000${unit.images[activeImage].imageUrl}`
                  : "https://images.unsplash.com/photo-1497366216548-37526070297c"
              }
              className="object-cover w-full h-[360px]"
            />
          </div>

          <div className="flex gap-3 mt-4">
            {unit.images?.map((img, i) => (
              <img
                key={img.id}
                src={`http://localhost:5000${img.imageUrl}`}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-16 object-cover rounded-xl cursor-pointer border ${
                  activeImage === i
                    ? "border-[#C9A86A]"
                    : "border-white/10"
                }`}
              />
            ))}
          </div>

        </div>

        {/* ================= DETAIL ================= */}
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl">

          <h1 className="text-3xl font-semibold">{unit.name}</h1>
          <p className="text-gray-400 mt-1">{unit.service?.name}</p>

          <p className="text-2xl font-semibold text-[#C9A86A] mt-6">
            Rp {unit.price.toLocaleString()}
          </p>

          {/* INFO TAMBAHAN */}
          <div className="mt-6 text-gray-400 text-sm">
            <p>Kapasitas: {unit.capacity || "-"} orang</p>
            <p>Tipe Sewa: {unit.service?.rentType}</p>
          </div>

          {/* ================= BUTTON ================= */}
          <button
            onClick={handleBooking}
            className="w-full mt-10 py-4 bg-[#C9A86A] text-black rounded-xl font-semibold hover:scale-[1.02] transition"
          >
            Booking Sekarang
          </button>

        </div>

      </div>

    </section>
  );
}