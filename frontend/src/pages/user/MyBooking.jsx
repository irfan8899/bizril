import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import CountdownTimer from "../../components/CountdownTimer";
import {
  CalendarIcon,
  TicketIcon,
  ClockIcon,
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  BuildingOfficeIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  ChevronRightIcon,
  ReceiptPercentIcon,
} from "@heroicons/react/24/outline";

export default function MyBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const navigate = useNavigate();

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/bookings/my");
      setBookings(res.data || []);
    } catch (err) {
      console.error("Error loading bookings:", err);
      if (err.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Hanya load sekali saat mount, dan saat window focus (tanpa interval)
  useEffect(() => {
    load();
    
    const handleFocus = () => load();
    window.addEventListener('focus', handleFocus);
    window.addEventListener('login', handleFocus);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('login', handleFocus);
    };
  }, [load]);

  const getFinalPrice = (unit) => {
    if (!unit) return 0;
    let price = unit.price;
    if (unit.isDiscountActive && unit.discountValue) {
      if (unit.discountType === "PERCENT") {
        price = price - (price * unit.discountValue / 100);
      } else {
        price = price - unit.discountValue;
      }
    }
    if (price < 0) price = 0;
    return price;
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "CONFIRMED":
        return {
          bg: "bg-green-100",
          text: "text-green-700",
          border: "border-green-200",
          icon: CheckCircleIcon,
          label: "Confirmed",
        };
      case "PARTIAL_PAID":
        return {
          bg: "bg-yellow-100",
          text: "text-yellow-700",
          border: "border-yellow-200",
          icon: ReceiptPercentIcon,
          label: "Partial Paid",
        };
      case "PENDING_PAYMENT":
        return {
          bg: "bg-blue-100",
          text: "text-blue-700",
          border: "border-blue-200",
          icon: ClockIcon,
          label: "Pending Payment",
        };
      case "CANCELLED":
        return {
          bg: "bg-red-100",
          text: "text-red-700",
          border: "border-red-200",
          icon: XCircleIcon,
          label: "Cancelled",
        };
      default:
        return {
          bg: "bg-gray-100",
          text: "text-gray-700",
          border: "border-gray-200",
          icon: ClockIcon,
          label: status,
        };
    }
  };

  const filteredBookings = filter === "ALL" 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === "CONFIRMED").length,
    pending: bookings.filter(b => b.status === "PENDING_PAYMENT").length,
    partial: bookings.filter(b => b.status === "PARTIAL_PAID").length,
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-2 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
          <p className="mt-4 text-gray-500">Memuat booking...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 bg-gray-50">
      <div className="container max-w-5xl mx-auto">
        
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Booking Saya</h1>
              <p className="mt-1 text-sm text-gray-500">
                Kelola dan pantau semua pemesanan venue Anda
              </p>
            </div>
            <div className="px-4 py-2 bg-white rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">
                Total Booking: <span className="font-semibold text-gray-900">{stats.total}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-4">
          <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <TicketIcon className="w-8 h-8 text-gray-400" />
            </div>
          </div>
          <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Confirmed</p>
                <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-blue-600">{stats.pending}</p>
              </div>
              <ClockIcon className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Partial Paid</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.partial}</p>
              </div>
              <ReceiptPercentIcon className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          {["ALL", "CONFIRMED", "PENDING_PAYMENT", "PARTIAL_PAID", "CANCELLED"].map((status) => {
            const count = status === "ALL" 
              ? stats.total 
              : bookings.filter(b => b.status === status).length;
            
            return (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all
                  ${filter === status 
                    ? "bg-blue-600 text-white shadow-md" 
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }
                `}
              >
                {status === "ALL" ? "Semua" : 
                 status === "CONFIRMED" ? "Confirmed" :
                 status === "PENDING_PAYMENT" ? "Pending" :
                 status === "PARTIAL_PAID" ? "Partial Paid" : "Cancelled"}
                <span className={`
                  ml-2 px-1.5 py-0.5 text-xs rounded-full
                  ${filter === status ? "bg-white/20" : "bg-gray-100 text-gray-600"}
                `}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredBookings.length === 0 ? (
          <div className="py-12 text-center bg-white rounded-xl">
            <TicketIcon className="w-16 h-16 mx-auto text-gray-300" />
            <p className="mt-3 text-gray-500">Tidak ada booking</p>
            <button
              onClick={() => window.location.href = "/"}
              className="px-4 py-2 mt-4 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Booking Sekarang
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const unit = booking.unit || {};
              const finalPrice = getFinalPrice(unit);
              const statusConfig = getStatusConfig(booking.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={booking.id} className="overflow-hidden transition-shadow bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
                  <div className="p-5 border-b border-gray-100">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-12 h-12 overflow-hidden bg-gray-100 rounded-lg">
                          {unit.imageUrl ? (
                            <img src={unit.imageUrl} alt={unit.name} className="object-cover w-full h-full" loading="lazy" />
                          ) : (
                            <BuildingOfficeIcon className="w-6 h-6 m-3 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h2 className="font-semibold text-gray-900">{unit.name}</h2>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="w-3 h-3 text-gray-400" />
                              <p className="text-xs text-gray-500">
                                {new Date(booking.bookingDate).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>
                            {booking.timeSlot && (
                              <div className="flex items-center gap-1">
                                <ClockIcon className="w-3 h-3 text-gray-400" />
                                <p className="text-xs text-gray-500">
                                  {booking.timeSlot.startTime}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className={`px-2.5 py-1 rounded-lg ${statusConfig.bg} border ${statusConfig.border}`}>
                        <div className="flex items-center gap-1">
                          <StatusIcon className={`w-3 h-3 ${statusConfig.text}`} />
                          <span className={`text-xs font-medium ${statusConfig.text}`}>
                            {statusConfig.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-xs text-gray-500">Kode Booking</p>
                        <p className="mt-1 font-mono font-semibold text-gray-900">{booking.bookingCode}</p>
                        
                        <div className="mt-3">
                          <p className="text-xs text-gray-500">Pembayaran</p>
                          <div className="flex flex-wrap items-baseline gap-2 mt-1">
                            {unit.isDiscountActive && (
                              <span className="text-sm text-gray-400 line-through">
                                Rp {unit.price?.toLocaleString()}
                              </span>
                            )}
                            <span className="text-xl font-bold text-gray-900">
                              Rp {finalPrice.toLocaleString()}
                            </span>
                          </div>
                          {booking.dpAmount > 0 && (
                            <div className="flex items-center gap-2 mt-1">
                              <BanknotesIcon className="w-3 h-3 text-gray-400" />
                              <p className="text-xs text-gray-600">
                                DP: Rp {booking.dpAmount.toLocaleString()}
                              </p>
                            </div>
                          )}
                          {booking.remainingAmount > 0 && (
                            <p className="text-xs text-orange-600">
                              Sisa: Rp {booking.remainingAmount.toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {booking.status === "PENDING_PAYMENT" && (
                          <>
                            <CountdownTimer expiredAt={booking.expiredAt} />
                            <button
                              onClick={async () => {
                                try {
                                  const res = await api.post("/payments/create", {
                                    bookingId: booking.id,
                                    type: "FULL"
                                  });
                                  window.location.href = res.data.redirect_url;
                                } catch {
                                  alert("Gagal pembayaran");
                                }
                              }}
                              className="w-full py-2 text-sm font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
                            >
                              Bayar Sekarang
                            </button>
                          </>
                        )}

                        {booking.status === "PARTIAL_PAID" && (
                          <>
                            <CountdownTimer expiredAt={booking.expiredAt} />
                            <div className="p-2 border border-yellow-100 rounded-lg bg-yellow-50">
                              <div className="flex items-center gap-1">
                                <ExclamationTriangleIcon className="w-3 h-3 text-yellow-600" />
                                <p className="text-xs text-yellow-700">
                                  Lunasi dalam 4 hari, DP hangus jika lewat
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={async () => {
                                  try {
                                    const res = await api.post("/payments/create", {
                                      bookingId: booking.id,
                                      type: "FULL"
                                    });
                                    window.location.href = res.data.redirect_url;
                                  } catch {
                                    alert("Gagal pelunasan");
                                  }
                                }}
                                className="flex-1 py-2 text-sm font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
                              >
                                Lunasi
                              </button>
                              <button
                                onClick={() => navigate(`/ticket/${booking.id}`)}
                                className="flex-1 py-2 text-sm font-medium text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200"
                              >
                                Detail
                              </button>
                            </div>
                          </>
                        )}

                        {booking.status === "CONFIRMED" && (
                          <div className="space-y-2">
                            {booking.qrCode && (
                              <div className="flex justify-center">
                                <img
                                  src={`http://localhost:5000${booking.qrCode}`}
                                  alt="QR"
                                  className="w-20 h-20 border rounded-lg"
                                  loading="lazy"
                                />
                              </div>
                            )}
                            <div className="flex gap-2">
                              {booking.invoice && (
                                <a
                                  href={`http://localhost:5000/${booking.invoice}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex items-center justify-center flex-1 gap-1 py-2 text-sm font-medium text-center text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200"
                                >
                                  <ArrowDownTrayIcon className="w-4 h-4" />
                                  Invoice
                                </a>
                              )}
                              <button
                                onClick={() => navigate(`/ticket/${booking.id}`)}
                                className="flex items-center justify-center flex-1 gap-1 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
                              >
                                <EyeIcon className="w-4 h-4" />
                                Tiket
                              </button>
                            </div>
                          </div>
                        )}

                        {booking.status === "CANCELLED" && (
                          <div className="p-3 text-center rounded-lg bg-red-50">
                            <XCircleIcon className="w-5 h-5 mx-auto text-red-600" />
                            <p className="mt-1 text-xs text-red-600">Booking dibatalkan</p>
                          </div>
                        )}

                        <button
                          onClick={() => navigate(`/ticket/${booking.id}`)}
                          className="flex items-center justify-center w-full gap-1 py-2 text-sm font-medium text-gray-600 transition-colors rounded-lg bg-gray-50 hover:bg-gray-100"
                        >
                          <ChevronRightIcon className="w-4 h-4" />
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}