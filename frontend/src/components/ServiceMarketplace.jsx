import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function ServiceMarketplace({ services }) {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const displayServices = services?.length > 0 ? services : [];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 overflow-hidden md:py-28 lg:py-32 bg-gradient-to-b from-white via-gray-50 to-gray-100"
    >
      <div className="absolute inset-0">
        <div className="absolute top-[-80px] left-[-80px] w-[300px] h-[300px] bg-[#D4AF37]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] bg-[#D4AF37]/5 blur-[120px] rounded-full" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />

        <div className="absolute top-1/2 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
        <div className="absolute top-1/2 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
                  Layanan Kami
                </span>
              </div>

              <h2
                className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Fasilitas & Layanan
                <br />
                <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
                  yang Tersedia
                </span>
              </h2>

              <div className="w-16 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mt-4" />
            </div>

            <div className="hidden gap-2 md:flex">
              <button
                onClick={() => scroll("left")}
                className={`p-2 rounded-full transition-all duration-300 ${
                  showLeftArrow
                    ? "bg-[#D4AF37] text-black hover:bg-[#C59B27] hover:scale-110"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
                disabled={!showLeftArrow}
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className={`p-2 rounded-full transition-all duration-300 ${
                  showRightArrow
                    ? "bg-[#D4AF37] text-black hover:bg-[#C59B27] hover:scale-110"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
                disabled={!showRightArrow}
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {displayServices.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl">
            <p className="text-gray-500">Belum ada layanan yang tersedia</p>
          </div>
        ) : (
          <>
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-6 pb-6 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {displayServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => navigate(`/layanan/${service.id}`)}
                  className="group relative min-w-[300px] sm:min-w-[380px] lg:min-w-[420px] h-[280px] lg:h-[300px] snap-start overflow-hidden cursor-pointer rounded-2xl lg:rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <img
                    src={
                      service.image && service.image !== "null"
                        ? `http://localhost:5000${service.image}`
                        : "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={service.name}
                    className="object-cover w-full h-full transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute inset-0 opacity-0 transition duration-500 bg-gradient-to-tr from-[#D4AF37]/20 via-transparent to-transparent group-hover:opacity-100" />
                  <div className="absolute inset-0 rounded-2xl lg:rounded-3xl ring-1 ring-white/10 group-hover:ring-[#D4AF37]/40 transition-all duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white lg:p-6">
                    <p className="text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase font-medium">
                      {service.category || "Premium Service"}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug lg:text-xl">
                      {service.name}
                    </h3>
                    {service.description && (
                      <p className="mt-1 text-xs text-gray-300 line-clamp-2">
                        {service.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-3">
                      <div className="h-[2px] bg-[#D4AF37] w-8 transition-all duration-500 group-hover:w-16" />
                      <ArrowRightIcon className="w-3 h-3 opacity-0 transition-all duration-500 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-[#D4AF37]" />
                    </div>
                  </div>

                  <div className="absolute transition-all duration-300 opacity-0 top-4 right-4 group-hover:opacity-100">
                    <div className="flex items-center gap-1 px-2 py-1 border rounded-full bg-black/50 backdrop-blur-sm border-white/20">
                      <EyeIcon className="w-3 h-3 text-white" />
                      <span className="text-xs text-white">Detail</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 text-center md:hidden">
              <p className="text-xs text-gray-400">Geser ke samping →</p>
            </div>
          </>
        )}
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}