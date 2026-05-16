import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function UserBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  // ================= LOAD DATA =================
  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/my");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBookings();

    // 🔥 auto refresh tiap 5 detik
    const interval = setInterval(fetchBookings, 5000);
    return () => clearInterval(interval);
  }, []);

  // ================= HANDLE PAYMENT =================
  const handlePay = async (bookingId, type) => {
    try {
      const res = await api.post("/payments/create", {
        bookingId,
        type
      });

      window.location.href = res.data.redirect_url;

    } catch (err) {
      alert("Gagal membuat pembayaran");
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl p-6 mx-auto">

      <h1 className="mb-6 text-2xl font-bold">
        Booking Saya
      </h1>

      {bookings.length === 0 && (
        <p className="text-gray-500">
          Belum ada booking
        </p>
      )}

      {bookings.map((b) => (
        <div
          key={b.id}
          className="p-5 mb-4 bg-white border shadow rounded-xl"
        >

          {/* HEADER */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {b.unit?.name}
            </h2>

            <span className={`px-3 py-1 text-xs rounded-full text-white
              ${b.status === "PENDING_PAYMENT" && "bg-yellow-500"}
              ${b.status === "PENDING_PAYMENT" && "bg-blue-500"}
              ${b.status === "CONFIRMED" && "bg-green-600"}
              ${b.status === "CANCELLED" && "bg-gray-500"}
            `}>
              {b.status}
            </span>
          </div>

          {/* INFO */}
          <p className="mt-2 text-sm text-gray-500">
            Kode: {b.bookingCode}
          </p>

          <p className="text-sm text-gray-500">
            Tanggal: {new Date(b.bookingDate).toLocaleDateString()}
          </p>

          <p className="mt-2 font-semibold">
            Total: Rp {b.totalPrice.toLocaleString()}
          </p>

          {/* DP INFO */}
          {b.dpAmount > 0 && (
            <div className="mt-2 text-sm text-gray-600">
              <p>DP: Rp {b.dpAmount.toLocaleString()}</p>
              <p>Sisa: Rp {b.remainingAmount.toLocaleString()}</p>
            </div>
          )}

          {/* ACTION */}
          <div className="mt-4">

            {/* 🔥 BAYAR DP */}
            {b.status === "PENDING_PAYMENT" && (
              <button
                onClick={() => handlePay(b.id, "DP")}
                className="px-4 py-2 text-white bg-yellow-500 rounded-lg"
              >
                Bayar DP
              </button>
            )}

            {/* 🔥 BAYAR FULL / PELUNASAN */}
            {b.status === "PENDING_PAYMENT" && (
              <button
                onClick={() => handlePay(b.id, "FULL")}
                className="px-4 py-2 text-white bg-blue-600 rounded-lg"
              >
                Bayar / Pelunasan
              </button>
            )}

            {/* 🔥 CONFIRMED */}
            {b.status === "CONFIRMED" && (
              <div>

                {b.qrCode && (
                  <img
                    src={`http://localhost:5000${b.qrCode}`}
                    className="w-32 mt-3 border rounded"
                  />
                )}

                {b.invoice && (
                  <a
                    href={`http://localhost:5000${b.invoice}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block mt-2 text-blue-600 underline"
                  >
                    Download Invoice
                  </a>
                )}

                <p className="mt-2 font-semibold text-green-600">
                  Booking dikonfirmasi 🎉
                </p>

              </div>
            )}

            {/* CANCEL */}
            {b.status === "CANCELLED" && (
              <p className="text-gray-500">
                Booking dibatalkan
              </p>
            )}

          </div>

        </div>
      ))}

    </div>
  );
}