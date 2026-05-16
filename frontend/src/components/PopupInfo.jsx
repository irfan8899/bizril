import { useState, useEffect } from "react";
import {
  XMarkIcon,
  FireIcon,
  GiftIcon,
  MegaphoneIcon,
  BellIcon,
  CalendarIcon,
  ClockIcon,
  TagIcon,
  SparklesIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";

export default function PopupInfo({ onClose, onDontShowAgain }) {
  const [currentPopup, setCurrentPopup] = useState(null);
  const [loading, setLoading] = useState(true);

  // Data popup yang bisa ditampilkan
  const popups = [
    {
      id: 1,
      type: "discount",
      title: "🔥 PROMO AKHIR TAHUN!",
      message: "Diskon 30% untuk semua penyewaan gedung dan ballroom",
      detail: "Kode promo: THR30",
      validUntil: "31 Desember 2024",
      icon: FireIcon,
      bgGradient: "from-red-500/20 to-orange-500/20",
      borderColor: "border-red-500/30",
      buttonText: "Booking Sekarang",
      buttonLink: "/booking",
    },
    {
      id: 2,
      type: "info",
      title: "📢 LAYANAN BARU!",
      message: "Sekarang tersedia layanan katering dan dekorasi",
      detail: "Booking venue + katering dapat harga spesial",
      validUntil: "Selamanya",
      icon: MegaphoneIcon,
      bgGradient: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
      buttonText: "Lihat Layanan",
      buttonLink: "/layanan",
    },
    {
      id: 3,
      type: "maintenance",
      title: "⚠️ INFORMASI PEMELIHARAAN",
      message: "Gedung Serbaguna akan ditutup sementara",
      detail: "Tanggal 25-27 Desember 2024 untuk pemeliharaan",
      validUntil: "28 Desember 2024",
      icon: BuildingOfficeIcon,
      bgGradient: "from-yellow-500/20 to-orange-500/20",
      borderColor: "border-yellow-500/30",
      buttonText: "Cek Alternatif",
      buttonLink: "/layanan/gedung",
    },
    {
      id: 4,
      type: "promo",
      title: "🎁 EARLY BIRD PROMO!",
      message: "Booking 30 hari sebelumnya dapat diskon 15%",
      detail: "Khusus untuk event pernikahan dan corporate",
      validUntil: "31 Januari 2025",
      icon: GiftIcon,
      bgGradient: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
      buttonText: "Klaim Promo",
      buttonLink: "/booking",
    },
    {
      id: 5,
      type: "holiday",
      title: "🎄 LIBUR NATAL & TAHUN BARU",
      message: "Kantor tutup 24-26 Desember & 31 Des-1 Jan",
      detail: "Booking online tetap bisa, respons akan diproses setelah liburan",
      validUntil: "2 Januari 2025",
      icon: CalendarIcon,
      bgGradient: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
      buttonText: "OK, Mengerti",
      buttonLink: null,
    },
  ];

  useEffect(() => {
    // Cek apakah user sudah memilih "Jangan tampilkan lagi"
    const dontShow = localStorage.getItem("dontShowPopup");
    const lastPopupDate = localStorage.getItem("lastPopupDate");
    const today = new Date().toDateString();

    if (dontShow === "true" && lastPopupDate === today) {
      setCurrentPopup(null);
      setLoading(false);
      return;
    }

    // Tentukan popup mana yang akan ditampilkan (bisa berdasarkan waktu atau random)
    // Contoh: tampilkan popup diskon di tanggal tertentu
    const today2 = new Date();
    let selectedPopup = null;

    // Cek apakah ada popup yang masih berlaku
    for (const popup of popups) {
      if (popup.validUntil !== "Selamanya") {
        const validDate = new Date(popup.validUntil);
        if (validDate >= today2) {
          selectedPopup = popup;
          break;
        }
      }
    }

    // Jika tidak ada yang spesifik, tampilkan random
    if (!selectedPopup) {
      const randomIndex = Math.floor(Math.random() * popups.length);
      selectedPopup = popups[randomIndex];
    }

    setCurrentPopup(selectedPopup);
    setLoading(false);
  }, []);

  const handleDontShowAgain = () => {
    localStorage.setItem("dontShowPopup", "true");
    localStorage.setItem("lastPopupDate", new Date().toDateString());
    onDontShowAgain?.();
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  if (loading || !currentPopup) return null;

  const Icon = currentPopup.icon;
  const isHoliday = currentPopup.type === "holiday";
  const isMaintenance = currentPopup.type === "maintenance";

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className={`relative max-w-md w-full rounded-2xl bg-gradient-to-br ${currentPopup.bgGradient} border ${currentPopup.borderColor} shadow-2xl overflow-hidden animate-scale-in`}>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
        
        {/* Icon Header */}
        <div className="flex justify-center pt-8">
          <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${currentPopup.bgGradient} border ${currentPopup.borderColor} flex items-center justify-center`}>
            <Icon className="w-10 h-10 text-[#D4AF37]" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 text-center">
          <h3 className="text-xl font-bold text-white">{currentPopup.title}</h3>
          
          <p className="mt-2 text-gray-300">
            {currentPopup.message}
          </p>
          
          {currentPopup.detail && (
            <p className="mt-1 text-sm text-[#D4AF37] font-medium">
              {currentPopup.detail}
            </p>
          )}
          
          {currentPopup.validUntil !== "Selamanya" && (
            <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
              <ClockIcon className="w-3 h-3" />
              <span>Berlaku hingga: {currentPopup.validUntil}</span>
            </div>
          )}

          {/* Tombol Aksi */}
          <div className="flex flex-col gap-2 mt-6">
            {currentPopup.buttonLink && (
              <a
                href={currentPopup.buttonLink}
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-all hover:scale-105 text-center"
              >
                {currentPopup.buttonText}
              </a>
            )}
            
            <button
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
            >
              Tutup
            </button>
            
            <button
              onClick={handleDontShowAgain}
              className="text-xs text-gray-500 transition-colors hover:text-gray-300"
            >
              Jangan tampilkan lagi hari ini
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute p-1 text-gray-400 transition-colors rounded-lg top-4 right-4 hover:bg-white/10 hover:text-white"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}