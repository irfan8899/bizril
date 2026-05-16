import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const bookingId = params.get("bookingId");

  useEffect(() => {
    if (!bookingId) {
      // kalau gak ada bookingId → balik home
      setTimeout(() => {
        navigate("/");
      }, 2000);
      return;
    }

    const timer = setTimeout(() => {
      navigate(`/ticket/${bookingId}`);
    }, 2500);

    return () => clearTimeout(timer);
  }, [bookingId, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-white">

      <div className="p-10 text-center bg-white shadow-xl rounded-2xl w-full max-w-md">

        {/* ICON */}
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-green-100 rounded-full">
          <span className="text-3xl">✅</span>
        </div>

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-green-600">
          Pembayaran Berhasil
        </h1>

        {/* DESC */}
        <p className="mt-2 text-gray-500">
          Tiket kamu sedang diproses
        </p>

        {/* LOADING */}
        <div className="mt-6 flex justify-center">
          <div className="w-6 h-6 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        {/* INFO */}
        <p className="mt-4 text-sm text-gray-400">
          Mengalihkan ke halaman tiket...
        </p>

      </div>

    </div>
  );
}