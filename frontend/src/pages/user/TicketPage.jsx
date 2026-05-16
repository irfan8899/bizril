import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import CountdownTimer from "../../components/CountdownTimer";
import ExpiredModal from "../../components/ExpiredModal";
import {
  TicketIcon,
  CalendarIcon,
  ClockIcon,
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  BuildingOfficeIcon,
  QrCodeIcon,
  ClipboardIcon,
  CheckBadgeIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

export default function TicketPage() {
  const { id } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showExpired, setShowExpired] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const loadBooking = useCallback(async () => {
    try {
      const res = await api.get(`/bookings/${id}`);
      setBooking(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Hanya load sekali saat mount, dan saat window focus (tanpa interval)
  useEffect(() => {
    loadBooking();
    
    const handleFocus = () => loadBooking();
    window.addEventListener('focus', handleFocus);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, [loadBooking]);

  const handlePayment = async () => {
    setIsPaying(true);
    try {
      const res = await api.post("/payments/create", {
        bookingId: booking.id,
        type: "FULL"
      });
      window.location.href = res.data.redirect_url;
    } catch (err) {
      alert("Gagal melakukan pelunasan. Silakan coba lagi.");
      setIsPaying(false);
    }
  };

  const copyBookingCode = () => {
    navigator.clipboard.writeText(booking.bookingCode);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const getStatusConfig = () => {
    switch (booking?.status) {
      case "CONFIRMED":
        return {
          color: "green",
          bg: "bg-green-50",
          border: "border-green-200",
          text: "text-green-700",
          icon: CheckCircleIcon,
          label: "Confirmed",
        };
      case "PARTIAL_PAID":
        return {
          color: "orange",
          bg: "bg-orange-50",
          border: "border-orange-200",
          text: "text-orange-700",
          icon: ClockIcon,
          label: "Menunggu Pelunasan",
        };
      case "CANCELLED":
        return {
          color: "red",
          bg: "bg-red-50",
          border: "border-red-200",
          text: "text-red-700",
          icon: XCircleIcon,
          label: "Dibatalkan",
        };
      default:
        return {
          color: "gray",
          bg: "bg-gray-50",
          border: "border-gray-200",
          text: "text-gray-700",
          icon: ClockIcon,
          label: booking?.status || "Pending",
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  if (loading || !booking) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-2 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
          <p className="mt-4 text-gray-500">Memuat tiket...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen p-4 bg-gray-50">
      <div className="w-full max-w-2xl overflow-hidden bg-white shadow-xl rounded-2xl">
        <div className="flex flex-col h-full max-h-[90vh]">
          
          <div className="flex-shrink-0 p-5 text-center border-b border-gray-100 bg-gradient-to-r from-blue-50 to-white">
            <div className="inline-flex items-center justify-center w-12 h-12 mb-2 bg-blue-100 rounded-full">
              <TicketIcon className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Detail Tiket</h1>
            <p className="text-xs text-gray-500">Informasi pemesanan venue</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 uppercase">Kode Booking</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="font-mono text-xl font-bold text-gray-900">
                      {booking.bookingCode}
                    </p>
                    <button
                      onClick={copyBookingCode}
                      className="p-1 text-gray-400 transition-colors rounded-lg hover:text-gray-600 hover:bg-gray-100"
                    >
                      {copySuccess ? (
                        <CheckBadgeIcon className="w-4 h-4 text-green-600" />
                      ) : (
                        <ClipboardIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full ${statusConfig.bg} border ${statusConfig.border}`}>
                  <div className="flex items-center gap-1">
                    <StatusIcon className={`w-3 h-3 ${statusConfig.text}`} />
                    <span className={`text-xs font-medium ${statusConfig.text}`}>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border-b border-gray-100">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-12 h-12 overflow-hidden bg-gray-100 rounded-lg">
                  {booking.unit?.imageUrl ? (
                    <img src={booking.unit.imageUrl} alt={booking.unit.name} className="object-cover w-full h-full" loading="lazy" />
                  ) : (
                    <BuildingOfficeIcon className="w-6 h-6 m-3 text-gray-400" />
                  )}
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">{booking.unit?.name}</h2>
                  <p className="text-xs text-gray-500">{booking.unit?.service?.name}</p>
                </div>
              </div>
            </div>

            <div className="p-5 border-b border-gray-100">
              <h3 className="mb-3 text-xs font-semibold text-gray-900 uppercase">Detail Pemesanan</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Tanggal</p>
                    <p className="text-xs font-medium text-gray-900">
                      {new Date(booking.bookingDate).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                {booking.timeSlot && (
                  <div className="flex items-center gap-2">
                    <ClockIcon className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Waktu</p>
                      <p className="text-xs font-medium text-gray-900">
                        {booking.timeSlot.startTime}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <CreditCardIcon className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-xs font-medium text-gray-900">
                      Rp {booking.totalAmount?.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <BanknotesIcon className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">DP</p>
                    <p className="text-xs font-medium text-gray-900">
                      Rp {booking.dpAmount?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border-b border-gray-100">
              <div className="text-center">
                {booking.qrCode ? (
                  <div className="inline-block p-2 bg-white border border-gray-200 rounded-lg">
                    <img
                      src={`http://localhost:5000${booking.qrCode}`}
                      alt="QR Code"
                      className="w-28 h-28"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="inline-flex flex-col items-center p-4 rounded-lg bg-gray-50">
                    <QrCodeIcon className="w-12 h-12 text-gray-300" />
                    <p className="mt-1 text-xs text-gray-400">QR belum tersedia</p>
                  </div>
                )}
                <p className="mt-2 text-xs text-gray-400">Tunjukkan saat check-in</p>
              </div>
            </div>

            {booking.status === "PARTIAL_PAID" && (
              <div className="p-5 border-b border-gray-100">
                <div className="p-3 mb-3 border border-orange-100 rounded-lg bg-orange-50">
                  <div className="flex items-center gap-2">
                    <ExclamationTriangleIcon className="w-4 h-4 text-orange-500" />
                    <p className="text-xs text-orange-700">
                      Lunasi dalam 4 hari, jika tidak DP hangus
                    </p>
                  </div>
                </div>

                {booking.expiredAt && (
                  <div className="mb-3">
                    <CountdownTimer
                      expiredAt={booking.expiredAt}
                      onExpire={() => setShowExpired(true)}
                    />
                  </div>
                )}

                <div className="p-3 mb-3 text-center rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500">Sisa Pembayaran</p>
                  <p className="text-xl font-bold text-gray-900">
                    Rp {booking.remainingAmount?.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isPaying}
                  className="w-full py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPaying ? "Memproses..." : "Lunasi Sekarang"}
                </button>
              </div>
            )}

            {booking.status === "CONFIRMED" && (
              <div className="p-5 border-b border-gray-100">
                <div className="p-3 border border-green-100 rounded-lg bg-green-50">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-green-600" />
                    <p className="text-xs text-green-700">Booking aktif, datang sesuai jadwal</p>
                  </div>
                </div>
              </div>
            )}

            {booking.status === "CANCELLED" && (
              <div className="p-5 border-b border-gray-100">
                <div className="p-3 border border-red-100 rounded-lg bg-red-50">
                  <div className="flex items-center gap-2">
                    <XCircleIcon className="w-4 h-4 text-red-600" />
                    <p className="text-xs text-red-700">Booking dibatalkan atau expired</p>
                  </div>
                </div>
              </div>
            )}

            {/* Invoice Download */}
{booking.invoice && (
  <div className="p-5">
    <a
      href={`http://localhost:5000${booking.invoice}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-full gap-2 py-2 text-sm font-medium text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200"
    >
      <ArrowDownTrayIcon className="w-4 h-4" />
      Download Invoice
    </a>
  </div>
)}
          </div>

          <div className="flex-shrink-0 py-3 text-center border-t border-gray-100 bg-gray-50">
            <p className="text-xs text-gray-400">Simpan tiket ini untuk check-in</p>
          </div>
        </div>
      </div>

      <ExpiredModal
        open={showExpired}
        onClose={() => {
          setShowExpired(false);
          window.location.href = "/";
        }}
      />
    </div>
  );
}