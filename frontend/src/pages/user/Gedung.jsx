import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import Footer from "../../components/Footer";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  FireIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  UsersIcon,
  WifiIcon,
  SparklesIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";

export default function Gedung() {
  const navigate = useNavigate();
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sort, setSort] = useState("");
  const [promoOnly, setPromoOnly] = useState(false);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        setLoading(true);
        const res = await api.get("/units/public");
        console.log("📦 All units:", res.data);
        
        // 🔥 JANGAN FILTER DULU - tampilkan semua unit dulu
        // Biar user lihat semua unit yang tersedia
        setUnits(res.data);
      } catch (err) {
        console.error("Error fetching units:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUnits();
  }, []);

  const handleClick = (unit) => {
    navigate(`/booking?unitId=${unit.id}`);
  };

  const getFinalPrice = (unit) => {
    let price = unit.price || 0;
    if (unit.isDiscountActive && unit.discountValue) {
      if (unit.discountType === "PERCENT") {
        price -= (price * unit.discountValue) / 100;
      } else {
        price -= unit.discountValue;
      }
    }
    return price < 0 ? 0 : price;
  };

  // Filter units
  const filteredUnits = units
    .filter((unit) => {
      if (!search) return true;
      return unit.name.toLowerCase().includes(search.toLowerCase()) ||
             unit.service?.name?.toLowerCase().includes(search.toLowerCase());
    })
    .filter((unit) => {
      if (category === "ALL") return true;
      return unit.service?.name?.toLowerCase().includes(category.toLowerCase());
    })
    .filter((unit) => {
      if (!promoOnly) return true;
      return unit.isDiscountActive;
    })
    .sort((a, b) => {
      if (sort === "LOW") return getFinalPrice(a) - getFinalPrice(b);
      if (sort === "HIGH") return getFinalPrice(b) - getFinalPrice(a);
      return 0;
    });

  // Get unique categories dari service name
  const categories = ["ALL", ...new Set(units.map(u => u.service?.name).filter(Boolean))];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
          <p className="mt-4 text-gray-400">Memuat venue...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative h-[300px] md:h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80"
            className="object-cover w-full h-full brightness-50"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A16] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#D4AF37]/10 backdrop-blur-sm">
              <BuildingOfficeIcon className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-medium text-[#D4AF37]">BizRIL Venues</span>
            </div>
            <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Temukan Venue
              <br />
              <span className="text-[#D4AF37]">Terbaik Anda</span>
            </h1>
            <p className="mt-4 text-gray-300">
              Booking cepat, aman, dan fleksibel untuk berbagai kebutuhan acara Anda
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative px-4 pb-20 mx-auto -mt-10 max-w-7xl sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="sticky z-20 mb-8 top-20">
          <div className="p-4 border shadow-xl rounded-2xl bg-white/5 backdrop-blur-xl border-white/10">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Cari gedung atau layanan..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white hover:bg-white/10 transition-colors md:w-auto"
              >
                <FunnelIcon className="w-4 h-4" />
                Filter
                {showFilters ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setSort(sort === "LOW" ? "" : "LOW")}
                  className={`px-4 py-2.5 text-sm rounded-xl transition-all ${
                    sort === "LOW"
                      ? "bg-[#D4AF37] text-black"
                      : "bg-black/40 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  Termurah
                </button>
                <button
                  onClick={() => setSort(sort === "HIGH" ? "" : "HIGH")}
                  className={`px-4 py-2.5 text-sm rounded-xl transition-all ${
                    sort === "HIGH"
                      ? "bg-[#D4AF37] text-black"
                      : "bg-black/40 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  Termahal
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="pt-4 mt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                          category === cat
                            ? "bg-[#D4AF37] text-black"
                            : "bg-white/5 text-gray-400 hover:bg-white/10"
                        }`}
                      >
                        {cat === "ALL" ? "Semua" : cat}
                      </button>
                    ))}
                  </div>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promoOnly}
                      onChange={(e) => setPromoOnly(e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-black/40 text-[#D4AF37]"
                    />
                    <span className="text-sm text-gray-300">Diskon Aktif</span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="mb-6">
          <p className="text-sm text-gray-400">
            Menampilkan <span className="font-semibold text-white">{filteredUnits.length}</span> venue
          </p>
        </div>

        {/* Grid Venues */}
        {filteredUnits.length === 0 ? (
          <div className="py-20 text-center">
            <BuildingOfficeIcon className="w-16 h-16 mx-auto text-gray-600" />
            <p className="mt-4 text-gray-400">Tidak ditemukan venue yang sesuai</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredUnits.map((unit) => {
              const finalPrice = getFinalPrice(unit);
              const discountPercent = unit.isDiscountActive && unit.discountType === "PERCENT" 
                ? unit.discountValue 
                : unit.isDiscountActive 
                  ? Math.round((unit.discountValue / unit.price) * 100)
                  : 0;

              return (
                <div
                  key={unit.id}
                  onClick={() => handleClick(unit)}
                  className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={
                        unit.images?.[0]?.imageUrl
                          ? `http://localhost:5000${unit.images[0].imageUrl}`
                          : "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={unit.name}
                      className="object-cover w-full h-full transition duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    
                    {unit.isDiscountActive && (
                      <div className="absolute px-2 py-1 bg-red-500 rounded-lg shadow-lg top-3 right-3">
                        <div className="flex items-center gap-1">
                          <FireIcon className="w-3 h-3 text-white" />
                          <span className="text-xs font-bold text-white">{discountPercent}% OFF</span>
                        </div>
                      </div>
                    )}

                    <div className="absolute flex items-center gap-1 px-2 py-1 rounded-lg bottom-3 left-3 bg-black/60 backdrop-blur-sm">
                      <StarSolid className="w-3 h-3 text-yellow-400" />
                      <span className="text-xs text-white">4.9</span>
                      <span className="text-xs text-gray-300">(120)</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-[#D4AF37] font-medium">
                        {unit.service?.name || "Venue"}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                      {unit.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400 line-clamp-2">
                      {unit.description || "Fasilitas premium dengan standar kualitas terbaik untuk acara Anda"}
                    </p>

                    <div className="flex items-center justify-between pt-3 mt-4 border-t border-white/10">
                      <div>
                        {unit.isDiscountActive && (
                          <p className="text-xs text-gray-400 line-through">
                            Rp {unit.price?.toLocaleString()}
                          </p>
                        )}
                        <p className="text-xl font-bold text-[#D4AF37]">
                          Rp {finalPrice.toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClick(unit);
                        }}
                        className="px-4 py-2 text-sm font-medium text-black transition-all rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] hover:scale-105"
                      >
                        Booking
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}