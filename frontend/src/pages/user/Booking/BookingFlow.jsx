import { useEffect, useState, useRef, useCallback } from "react";
import api from "../../../services/api";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { io } from "socket.io-client";
import CountdownTimer from "../../../components/CountdownTimer";
import ExpiredModal from "../../../components/ExpiredModal";
import {
  CalendarIcon,
  UserIcon,
  PhoneIcon,
  ClockIcon,
  CreditCardIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  GiftIcon,
  ShieldCheckIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  MapPinIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";

// Socket singleton
let socketInstance = null;
const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io("http://localhost:5000", {
      transports: ['websocket'],
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });
  }
  return socketInstance;
};

export default function BookingFlow() {
  const [searchParams] = useSearchParams();
  const unitId = searchParams.get("unitId");

  const [unit, setUnit] = useState(null);
  const [step, setStep] = useState(1);
  const [expiredAt, setExpiredAt] = useState(null);
  const [showExpired, setShowExpired] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedDayName, setSelectedDayName] = useState("");
  const [holdExpiresAt, setHoldExpiresAt] = useState(null);
  const [slotLoading, setSlotLoading] = useState(false);

  const [booking, setBooking] = useState({
    bookingDate: "",
    timeSlotId: null,
    namaPemesan: "",
    instansi: "",
    alamat: "",
    pekerjaan: "",
    email: "",
    phone: "",
    catatanAcara: "",
    dpAmount: 0,
    remainingAmount: 0,
    status: "",
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  const isHourly = unit?.service?.rentType === "HOURLY";
  
  // Cek Ballroom/GSG (DP 30% khusus)
  const isBigEvent =
    unit?.service?.name?.toLowerCase().includes("ballroom") ||
    unit?.service?.name?.toLowerCase().includes("gsg");

  // Hitung harga setelah diskon
  const getFinalPrice = () => {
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

  const finalPrice = getFinalPrice();
  
  // DP 30% khusus Ballroom/GSG, selain itu full bayar
  const dp = isBigEvent ? Math.ceil(finalPrice * 0.3) : finalPrice;

  // Cek slot availability
  const checkSlotAvailability = async (date, slotId) => {
    if (!date || !slotId) return true;
    try {
      const res = await api.get(`/timeslots/check?unitId=${unitId}&date=${date}&slotId=${slotId}`);
      return res.data.available;
    } catch {
      return true;
    }
  };

  // Load unit
  useEffect(() => {
    const abortController = new AbortController();
    
    const load = async () => {
      try {
        const res = await api.get("/units/public", {
          signal: abortController.signal
        });
        const data = res.data.find((u) => u.id == unitId);
        if (data) setUnit(data);
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    };
    
    if (unitId) load();
    return () => abortController.abort();
  }, [unitId]);

  // Fetch blocked dates
  useEffect(() => {
    const abortController = new AbortController();
    
    const fetchBlocked = async () => {
      try {
        const res = await api.get(`/bookings/blocked-dates?unitId=${unitId}`, {
          signal: abortController.signal
        });
        setBlockedDates(res.data.map((d) => new Date(d)));
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    };
    
    if (unitId) fetchBlocked();
    return () => abortController.abort();
  }, [unitId]);

  // Fetch slots (08:00 - 22:00, minimal 1 jam)
  useEffect(() => {
    const abortController = new AbortController();
    
    const fetchSlots = async () => {
      if (!selectedDate || !isHourly) return;
      setSlotLoading(true);
      try {
        const res = await api.get(
          `/timeslots/available?unitId=${unitId}&bookingDate=${selectedDate}`,
          { signal: abortController.signal }
        );
        const filteredSlots = res.data.filter(slot => {
          const startHour = parseInt(slot.startTime.split(':')[0]);
          return startHour >= 8 && startHour < 22;
        });
        setSlots(filteredSlots);
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      } finally {
        setSlotLoading(false);
      }
    };
    
    fetchSlots();
    return () => abortController.abort();
  }, [selectedDate, isHourly]);

  // Update day name
  useEffect(() => {
    if (selectedDate) {
      const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
      const dayName = days[new Date(selectedDate).getDay()];
      setSelectedDayName(dayName);
    }
  }, [selectedDate]);

  // Hold timer 10 menit
  useEffect(() => {
    if (holdExpiresAt) {
      const interval = setInterval(() => {
        if (new Date() > new Date(holdExpiresAt)) {
          setHoldExpiresAt(null);
          alert("⏰ Waktu hold telah habis! Silakan booking ulang.");
          window.location.reload();
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [holdExpiresAt]);

  // Socket events
  useEffect(() => {
    const socket = getSocket();
    
    const handleSlotUpdated = (data) => {
      if (data.unitId == unitId && data.date === selectedDate) {
        const fetchSlots = async () => {
          try {
            const res = await api.get(
              `/timeslots/available?unitId=${unitId}&bookingDate=${selectedDate}`
            );
            setSlots(res.data);
          } catch (err) {
            console.error(err);
          }
        };
        fetchSlots();
      }
    };
    
    const handlePaymentSuccess = (data) => {
      if (data.bookingId === bookingId) {
        if (data.status === "PARTIAL_PAID") setStep(4);
        if (data.status === "CONFIRMED") setStep(5);
      }
    };
    
    socket.on("slotUpdated", handleSlotUpdated);
    socket.on("paymentSuccess", handlePaymentSuccess);
    
    return () => {
      socket.off("slotUpdated", handleSlotUpdated);
      socket.off("paymentSuccess", handlePaymentSuccess);
    };
  }, [bookingId, unitId, selectedDate]);

  const validateStep1 = () => {
    const errors = {};
    if (!booking.bookingDate) errors.bookingDate = "Pilih tanggal booking";
    if (!booking.namaPemesan?.trim()) errors.namaPemesan = "Nama lengkap wajib diisi";
    if (!booking.instansi?.trim()) errors.instansi = "Instansi/perusahaan wajib diisi";
    if (!booking.alamat?.trim()) errors.alamat = "Alamat wajib diisi";
    if (!booking.pekerjaan?.trim()) errors.pekerjaan = "Pekerjaan wajib diisi";
    if (!booking.email?.trim()) errors.email = "Email wajib diisi";
    if (booking.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) {
      errors.email = "Email tidak valid";
    }
    if (!booking.phone?.trim()) errors.phone = "Nomor HP wajib diisi";
    if (booking.phone && !/^[0-9]{10,13}$/.test(booking.phone)) {
      errors.phone = "Nomor HP tidak valid (10-13 digit)";
    }
    if (isHourly && !selectedSlot) errors.timeSlot = "Pilih waktu booking";
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const createBooking = async () => {
    if (!validateStep1()) return;
    
    if (isHourly && selectedSlot) {
      const isAvailable = await checkSlotAvailability(selectedDate, selectedSlot.id);
      if (!isAvailable) {
        alert("Maaf, slot waktu yang dipilih sudah dibooking oleh pengguna lain. Silakan pilih slot lain.");
        return;
      }
    }
    
    setIsSubmitting(true);
    try {
      const res = await api.post("/bookings", {
        namaPemesan: booking.namaPemesan,
        instansi: booking.instansi,
        alamat: booking.alamat,
        pekerjaan: booking.pekerjaan,
        email: booking.email,
        phone: booking.phone,
        catatanAcara: booking.catatanAcara,
        unitId: Number(unitId),
        bookingDate: dayjs(booking.bookingDate).toDate(),
        timeSlotId: selectedSlot?.id || null,
      });

      const data = res.data.data;
      setBookingId(data.id);
      setExpiredAt(data.expiredAt);
      setHoldExpiresAt(data.expiredAt);
      setBooking({
        ...booking,
        dpAmount: data.dpAmount,
        remainingAmount: data.remainingAmount,
        status: data.status,
      });
      setStep(3);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePayment = async (type) => {
    try {
      const res = await api.post("/payments/create", {
        bookingId,
        type,
      });
      window.location.href = res.data.redirect_url;
    } catch {
      alert("Gagal pembayaran");
    }
  };

  if (!unit) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto border-4 border-t-4 border-yellow-500 rounded-full animate-spin border-t-transparent"></div>
          <p className="mt-4 text-white">Memuat informasi venue...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Breadcrumb */}
      <div className="relative overflow-hidden bg-black/20">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent"></div>
        <div className="container px-4 py-8 mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Beranda</span>
            <ChevronRightIcon className="w-4 h-4" />
            <span>Booking</span>
            <ChevronRightIcon className="w-4 h-4" />
            <span className="text-yellow-500">{unit.name}</span>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8 mx-auto">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {[
                  { step: 1, label: "Isi Data", icon: UserIcon },
                  { step: 2, label: "Konfirmasi", icon: CheckCircleIcon },
                  { step: 3, label: "Pembayaran", icon: CreditCardIcon },
                ].map((item, idx) => (
                  <div key={item.step} className="relative flex-1">
                    <div className="flex items-center">
                      <div className={`
                        relative z-10 flex items-center justify-center w-10 h-10 rounded-full
                        ${step >= item.step 
                          ? "bg-yellow-500 text-black" 
                          : "bg-gray-700 text-gray-400"}
                        transition-all duration-300
                      `}>
                        {step > item.step ? (
                          <CheckCircleIcon className="w-5 h-5" />
                        ) : (
                          <item.icon className="w-5 h-5" />
                        )}
                      </div>
                      {idx < 2 && (
                        <div className={`
                          flex-1 h-0.5 mx-2
                          ${step > item.step ? "bg-yellow-500" : "bg-gray-700"}
                        `} />
                      )}
                    </div>
                    <p className="absolute mt-2 text-xs text-gray-400 -translate-x-1/2 left-1/2 whitespace-nowrap">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border bg-white/5 backdrop-blur-sm rounded-2xl border-white/10">
              {/* STEP 1: FORM DATA DIRI */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white">Informasi Pemesan</h2>
                  
                  {/* Tanggal Booking */}
                  <div>
                    <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                      <CalendarIcon className="w-4 h-4" />
                      Pilih Tanggal
                    </label>
                    <DatePicker
                      inline
                      minDate={new Date()}
                      excludeDates={blockedDates}
                      selected={selectedDate ? new Date(selectedDate) : null}
                      onChange={(d) => {
                        const f = dayjs(d).format("YYYY-MM-DD");
                        setSelectedDate(f);
                        setBooking({ ...booking, bookingDate: f });
                        setSelectedSlot(null);
                        setValidationErrors({ ...validationErrors, bookingDate: null });
                      }}
                      className="w-full rounded-xl"
                    />
                    {selectedDate && (
                      <p className="mt-2 text-sm text-yellow-500">
                        📅 {selectedDayName}, {dayjs(selectedDate).format("DD MMMM YYYY")}
                      </p>
                    )}
                    {validationErrors.bookingDate && (
                      <p className="mt-1 text-sm text-red-400">{validationErrors.bookingDate}</p>
                    )}
                  </div>

                  {/* Time Slots */}
                  {isHourly && (
                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <ClockIcon className="w-4 h-4" />
                        Pilih Waktu (08:00 - 22:00)
                      </label>
                      {slotLoading ? (
                        <div className="py-8 text-center">
                          <div className="w-8 h-8 mx-auto border-2 border-yellow-500 rounded-full animate-spin border-t-transparent"></div>
                          <p className="mt-2 text-sm text-gray-400">Memuat jadwal...</p>
                        </div>
                      ) : slots.length > 0 ? (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {slots.map((slot) => (
                            <button
                              key={slot.id}
                              onClick={() => {
                                setSelectedSlot(slot);
                                setValidationErrors({ ...validationErrors, timeSlot: null });
                              }}
                              disabled={!slot.isAvailable}
                              className={`
                                p-3 rounded-xl text-center transition-all duration-200
                                ${!slot.isAvailable 
                                  ? "bg-red-500/20 text-gray-400 cursor-not-allowed line-through" 
                                  : selectedSlot?.id === slot.id
                                    ? "bg-yellow-500 text-black font-semibold shadow-lg scale-105"
                                    : "bg-white/10 text-white hover:bg-white/20"
                                }
                              `}
                            >
                              {slot.startTime} - {slot.endTime}
                              {!slot.isAvailable && (
                                <span className="block text-[10px] text-red-400">Booked</span>
                              )}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="py-4 text-center text-gray-400">
                          Tidak ada jadwal tersedia untuk tanggal ini
                        </p>
                      )}
                      <p className="mt-2 text-xs text-gray-500">
                        ⏰ Minimal sewa 1 jam | Jam operasional: 08:00 - 22:00
                      </p>
                      {validationErrors.timeSlot && (
                        <p className="mt-1 text-sm text-red-400">{validationErrors.timeSlot}</p>
                      )}
                    </div>
                  )}

                  {/* Form Data Diri */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <UserIcon className="w-4 h-4" />
                        Nama Lengkap <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Masukkan nama lengkap"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.namaPemesan ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.namaPemesan}
                        onChange={(e) => {
                          setBooking({ ...booking, namaPemesan: e.target.value });
                          setValidationErrors({ ...validationErrors, namaPemesan: null });
                        }}
                      />
                      {validationErrors.namaPemesan && <p className="mt-1 text-sm text-red-400">{validationErrors.namaPemesan}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <BuildingOfficeIcon className="w-4 h-4" />
                        Instansi/Perusahaan <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Nama instansi/perusahaan"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.instansi ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.instansi}
                        onChange={(e) => {
                          setBooking({ ...booking, instansi: e.target.value });
                          setValidationErrors({ ...validationErrors, instansi: null });
                        }}
                      />
                      {validationErrors.instansi && <p className="mt-1 text-sm text-red-400">{validationErrors.instansi}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <BriefcaseIcon className="w-4 h-4" />
                        Pekerjaan <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Pekerjaan"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.pekerjaan ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.pekerjaan}
                        onChange={(e) => {
                          setBooking({ ...booking, pekerjaan: e.target.value });
                          setValidationErrors({ ...validationErrors, pekerjaan: null });
                        }}
                      />
                      {validationErrors.pekerjaan && <p className="mt-1 text-sm text-red-400">{validationErrors.pekerjaan}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <EnvelopeIcon className="w-4 h-4" />
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.email ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.email}
                        onChange={(e) => {
                          setBooking({ ...booking, email: e.target.value });
                          setValidationErrors({ ...validationErrors, email: null });
                        }}
                      />
                      {validationErrors.email && <p className="mt-1 text-sm text-red-400">{validationErrors.email}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <PhoneIcon className="w-4 h-4" />
                        No WhatsApp <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="081234567890"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.phone ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.phone}
                        onChange={(e) => {
                          setBooking({ ...booking, phone: e.target.value });
                          setValidationErrors({ ...validationErrors, phone: null });
                        }}
                      />
                      {validationErrors.phone && <p className="mt-1 text-sm text-red-400">{validationErrors.phone}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <MapPinIcon className="w-4 h-4" />
                        Alamat <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        placeholder="Alamat lengkap"
                        rows="2"
                        className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${validationErrors.alamat ? "border-red-400 focus:ring-red-400" : "border-white/20 focus:ring-yellow-500"}`}
                        value={booking.alamat}
                        onChange={(e) => {
                          setBooking({ ...booking, alamat: e.target.value });
                          setValidationErrors({ ...validationErrors, alamat: null });
                        }}
                      />
                      {validationErrors.alamat && <p className="mt-1 text-sm text-red-400">{validationErrors.alamat}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-300">
                        <DocumentTextIcon className="w-4 h-4" />
                        Catatan Acara <span className="text-xs text-gray-500">(opsional)</span>
                      </label>
                      <textarea
                        placeholder="Contoh: Acara pernikahan, seminar, workshop, dll..."
                        rows="2"
                        className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/10 border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        value={booking.catatanAcara}
                        onChange={(e) => setBooking({ ...booking, catatanAcara: e.target.value })}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full py-3 font-semibold text-black transition-all bg-yellow-500 rounded-xl hover:bg-yellow-400 hover:shadow-lg"
                  >
                    Lanjut ke Konfirmasi
                  </button>
                </div>
              )}

              {/* STEP 2: KONFIRMASI */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white">Konfirmasi Booking</h2>
                  
                  <div className="p-4 rounded-xl bg-white/5">
                    <h3 className="mb-3 font-semibold text-yellow-500">Detail Pemesanan</h3>
                    <div className="space-y-2 text-gray-300">
                      <p>📅 Tanggal: {dayjs(booking.bookingDate).format("DD MMMM YYYY")}</p>
                      {selectedDayName && <p>📆 Hari: {selectedDayName}</p>}
                      {isHourly && selectedSlot && (
                        <p>⏰ Waktu: {selectedSlot.startTime} - {selectedSlot.endTime}</p>
                      )}
                      <hr className="my-2 border-white/10" />
                      <p>👤 Nama: {booking.namaPemesan}</p>
                      <p>🏢 Instansi: {booking.instansi}</p>
                      <p>💼 Pekerjaan: {booking.pekerjaan}</p>
                      <p>📧 Email: {booking.email}</p>
                      <p>📱 No. HP: {booking.phone}</p>
                      <p>📍 Alamat: {booking.alamat}</p>
                      {booking.catatanAcara && (
                        <p>📝 Catatan Acara: {booking.catatanAcara}</p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={createBooking}
                    disabled={isSubmitting}
                    className="w-full py-3 font-semibold text-black transition-all bg-yellow-500 rounded-xl hover:bg-yellow-400 hover:shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? "Memproses..." : "Konfirmasi & Lanjutkan"}
                  </button>
                </div>
              )}

              {/* STEP 3: PEMBAYARAN */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white">Metode Pembayaran</h2>
                  
                  {holdExpiresAt && (
                    <div className="p-3 border rounded-lg bg-orange-500/20 border-orange-500/30">
                      <div className="flex items-center gap-2">
                        <ExclamationTriangleIcon className="w-5 h-5 text-orange-400" />
                        <span className="text-sm text-orange-300">Waktu hold slot: </span>
                        <CountdownTimer expiredAt={holdExpiresAt} onExpire={() => {}} />
                      </div>
                      <p className="mt-1 text-xs text-orange-400/70">
                        ⚠️ Jika tidak dibayar dalam 10 menit, slot akan otomatis dibuka untuk pengguna lain
                      </p>
                    </div>
                  )}

                  <div className="space-y-3">
                    {isBigEvent ? (
                      <button
                        onClick={() => handlePayment("DP")}
                        className="w-full p-5 text-left transition-all bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl hover:shadow-xl transform hover:scale-[1.02]"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-semibold text-black">Bayar DP 30%</p>
                            <p className="text-sm text-black/70">Booking langsung confirmed setelah DP</p>
                            <div className="flex items-center gap-2 mt-2">
                              <GiftIcon className="w-4 h-4 text-black/70" />
                              <span className="text-xs text-black/70">Sisa pembayaran dapat dilunasi nanti</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-black">Rp {dp.toLocaleString()}</p>
                            <p className="text-xs text-black/50">Sisa: Rp {(finalPrice - dp).toLocaleString()}</p>
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div className="p-4 border rounded-lg bg-blue-500/20 border-blue-500/30">
                        <p className="text-sm text-blue-300">
                          ℹ️ Untuk venue ini, pembayaran harus lunas saat booking.
                        </p>
                      </div>
                    )}

                    <button
                      onClick={() => handlePayment("FULL")}
                      className="w-full p-5 text-left transition-all bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl hover:shadow-xl transform hover:scale-[1.02]"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-semibold text-white">Bayar Lunas</p>
                          <p className="text-sm text-white/70">Pembayaran penuh langsung</p>
                          <div className="flex items-center gap-2 mt-2">
                            <ShieldCheckIcon className="w-4 h-4 text-white/70" />
                            <span className="text-xs text-white/70">Booking langsung confirmed</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-white">Rp {finalPrice.toLocaleString()}</p>
                          {unit.isDiscountActive && (
                            <p className="text-xs text-green-300">Setelah diskon</p>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>

                  {unit.isDiscountActive && (
                    <div className="p-3 border rounded-lg bg-green-500/20 border-green-500/30">
                      <p className="text-sm text-green-300">
                        🎉 Harga spesial! Anda mendapatkan diskon {
                          unit.discountType === "PERCENT" 
                            ? `${unit.discountValue}%` 
                            : `Rp ${unit.discountValue?.toLocaleString()}`
                        }
                      </p>
                      <p className="mt-1 text-xs text-green-400/70">
                        Harga asli: Rp {unit.price?.toLocaleString()} → Harga diskon: Rp {finalPrice.toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: PELUNASAN */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white">Pelunasan</h2>
                  
                  <CountdownTimer
                    expiredAt={expiredAt}
                    onExpire={() => setShowExpired(true)}
                  />

                  <div className="p-6 text-center border rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50">
                    <p className="mb-2 text-gray-300">Sisa yang harus dibayar</p>
                    <p className="text-4xl font-bold text-green-500">
                      Rp {booking.remainingAmount?.toLocaleString()}
                    </p>
                    <p className="mt-2 text-xs text-yellow-400">
                      ⚠️ Jika tidak dilunasi dalam 4 hari, DP akan hangus
                    </p>
                  </div>

                  <button
                    onClick={() => handlePayment("FULL")}
                    className="w-full py-3 font-semibold text-white transition-all bg-green-500 rounded-xl hover:bg-green-400 hover:shadow-lg"
                  >
                    Lunasi Sekarang
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Summary */}
          <div className="lg:col-span-1">
  <div className="sticky top-8">
    <div className="overflow-hidden border rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border-white/10">
      
      {/* ========== INI BAGIAN GAMBAR ========== */}
      <div className="relative h-48 overflow-hidden bg-gray-800">
        {/* Cek apakah ada gambar di unit.images (array) */}
        {unit.images && unit.images.length > 0 ? (
          <img
            src={unit.images[0].imageUrl?.startsWith('http') 
              ? unit.images[0].imageUrl 
              : `http://localhost:5000${unit.images[0].imageUrl}`}
            alt={unit.name}
            className="object-cover w-full h-full"
            loading="lazy"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
            }}
          />
        ) : unit.imageUrl ? (
          <img
            src={unit.imageUrl.startsWith('http') 
              ? unit.imageUrl 
              : `http://localhost:5000${unit.imageUrl}`}
            alt={unit.name}
            className="object-cover w-full h-full"
            loading="lazy"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
            }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full bg-gray-800">
            <BuildingOfficeIcon className="w-16 h-16 text-gray-600" />
            <p className="mt-2 text-sm text-gray-500">No Image</p>
          </div>
        )}
      </div>

                <div className="p-5">
                  <h3 className="mb-2 text-xl font-bold text-white">{unit.name}</h3>
                  
                  {unit.capacity && (
                    <div className="flex items-center gap-2 mb-3 text-sm text-gray-400">
                      <UsersIcon className="w-4 h-4" />
                      <span>Kapasitas: {unit.capacity} orang</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-yellow-500" />
                    ))}
                    <span className="ml-2 text-sm text-gray-400">(120 ulasan)</span>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">Harga</span>
                      {unit.isDiscountActive ? (
                        <div className="text-right">
                          <span className="text-sm text-gray-500 line-through">
                            Rp {unit.price?.toLocaleString()}
                          </span>
                          <span className="ml-2 text-xl font-bold text-green-500">
                            Rp {finalPrice.toLocaleString()}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xl font-bold text-white">
                          Rp {finalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {isBigEvent && (
                      <div className="p-3 mt-3 border rounded-lg bg-yellow-500/10 border-yellow-500/30">
                        <div className="flex items-center gap-2 mb-1">
                          <GiftIcon className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-semibold text-yellow-500">Info DP 30%</span>
                        </div>
                        <p className="text-sm text-gray-300">
                          DP 30%: Rp {dp.toLocaleString()}<br />
                          Sisa: Rp {(finalPrice - dp).toLocaleString()}
                        </p>
                        <p className="mt-1 text-xs text-yellow-500/70">
                          ⚡ Booking langsung confirmed setelah DP
                        </p>
                        <p className="mt-1 text-xs text-red-400/70">
                          ⚠️ Pelunasan maksimal 4 hari, jika tidak DP hangus
                        </p>
                      </div>
                    )}

                    <div className="p-3 mt-3 border rounded-lg bg-blue-500/10 border-blue-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <ClockIcon className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-semibold text-blue-500">Jam Operasional</span>
                      </div>
                      <p className="text-sm text-gray-300">🕐 08:00 - 22:00</p>
                      <p className="mt-1 text-xs text-gray-400">Minimal sewa 1 jam</p>
                    </div>

                    <div className="p-3 mt-3 border rounded-lg bg-blue-500/10 border-blue-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <ShieldCheckIcon className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-semibold text-blue-500">Garansi Terbaik</span>
                      </div>
                      <p className="text-xs text-gray-400">
                        Pembayaran aman & terenkripsi. Dukungan pelanggan 24/7.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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