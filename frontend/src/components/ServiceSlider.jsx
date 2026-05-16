import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRightIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  UserGroupIcon,
  StarIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

export default function ServiceSection() {
  const [services, setServices] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/services/public");
        setServices(res.data);
      } catch (err) {
        console.error("Gagal ambil service:", err);
      }
    };
    fetchData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 overflow-hidden bg-gradient-to-b from-[#0A1A16] to-[#0F1F1C] md:py-28"
    >
      {/* Background Pattern - Simplified */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.08),transparent_60%)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        
        {/* Simple pattern instead of SVG */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute top-20 left-32 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute top-40 left-60 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute top-60 left-20 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute top-80 left-96 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute top-100 left-40 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute bottom-20 right-20 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute bottom-40 right-60 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute bottom-60 right-32 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
          <div className="absolute bottom-80 right-96 w-1 h-1 rounded-full bg-[#D4AF37]/30" />
        </div>
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border rounded-full bg-white/5 backdrop-blur-sm border-white/10">
            <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
              Our Services
            </span>
          </div>

          <h2
            className="text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Fasilitas{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
              Eksklusif
            </span>{" "}
            Kami
          </h2>

          <p className="max-w-2xl mx-auto mt-4 text-base text-gray-400 md:text-lg">
            Pilihan layanan terbaik untuk kebutuhan profesional, event, dan
            operasional bisnis Anda dengan standar kualitas premium
          </p>

          <div className="flex justify-center mt-6">
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
          </div>
        </motion.div>

        {/* Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {/* Left - Large Card */}
          {services[0] && (
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2"
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                onClick={() => navigate(`/layanan/${services[0].id}`)}
                className="relative h-[480px] lg:h-[540px] rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div
                  className="absolute inset-0 transition duration-700 bg-center bg-cover group-hover:scale-110"
                  style={{
                    backgroundImage:
                      services[0].image && services[0].image !== "null"
                        ? `url(http://localhost:5000${services[0].image})`
                        : `url(https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1400&q=80)`,
                  }}
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

                {/* Gold Glow on Hover */}
                <div className="absolute inset-0 opacity-0 transition duration-500 bg-gradient-to-t from-[#D4AF37]/20 via-transparent to-transparent group-hover:opacity-100" />

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-[#D4AF37]/50 transition-all duration-300" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/30">
                      <span className="text-xs font-medium text-[#D4AF37]">
                        {services[0].category || "Premium Service"}
                      </span>
                    </div>
                    {services[0].isPopular && (
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">
                        <StarIcon className="w-3 h-3 text-[#D4AF37]" />
                        <span className="text-xs text-white">Popular</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
                    {services[0].name}
                  </h3>

                  <p className="max-w-md mt-2 text-sm text-gray-300 md:text-base">
                    {services[0].description || "Layanan premium dengan kualitas terbaik untuk kebutuhan Anda"}
                  </p>

                  <div className="flex items-center gap-2 mt-4 text-[#D4AF37] group-hover:gap-3 transition-all duration-300">
                    <span className="text-sm font-medium">Jelajahi</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Right - Scrollable List */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col h-[480px] lg:h-[540px] overflow-y-auto gap-4 pr-1 custom-scroll"
          >
            {services.slice(1).map((item, idx) => (
              <div
                key={item.id}
                onClick={() => navigate(`/layanan/${item.id}`)}
                onMouseEnter={() => setHoveredIndex(idx + 1)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative cursor-pointer group"
              >
                <div className="relative h-[150px] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  {/* Image */}
                  <div
                    className="absolute inset-0 transition duration-500 bg-center bg-cover group-hover:scale-105"
                    style={{
                      backgroundImage:
                        item.image && item.image !== "null"
                          ? `url(http://localhost:5000${item.image})`
                          : `url(https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1400&q=80)`,
                    }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 transition duration-500 bg-gradient-to-r from-[#D4AF37]/20 via-transparent to-transparent group-hover:opacity-100" />

                  {/* Content */}
                  <div className="absolute inset-0 flex items-center justify-between p-5">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-[#D4AF37]">
                          {item.category || "Service"}
                        </span>
                        {item.isNew && (
                          <span className="px-1.5 py-0.5 text-[10px] font-semibold text-black bg-[#D4AF37] rounded">
                            NEW
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-semibold text-white md:text-lg">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs text-gray-400 line-clamp-1">
                        {item.description || "Layanan premium berkualitas tinggi"}
                      </p>
                    </div>
                    <div className="ml-4 transition-opacity opacity-0 group-hover:opacity-100">
                      <div className="p-2 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/30">
                        <ChevronRightIcon className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                    </div>
                  </div>

                  {/* Border Effect */}
                  <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-[#D4AF37]/30 transition-all duration-300" />
                </div>
              </div>
            ))}

            {/* Call to Action Card */}
            <div className="relative mt-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37]/10 to-[#C59B27]/5 border border-[#D4AF37]/20">
              <div className="p-5 text-center">
                <BuildingOfficeIcon className="w-8 h-8 mx-auto text-[#D4AF37]" />
                <h4 className="mt-2 font-semibold text-white">Butuh Bantuan?</h4>
                <p className="mt-1 text-xs text-gray-400">
                  Konsultasikan kebutuhan Anda dengan tim kami
                </p>
                <button
                  onClick={() => navigate("/kontak")}
                  className="mt-3 px-4 py-1.5 text-xs font-medium text-black transition-all rounded-full bg-[#D4AF37] hover:bg-[#C59B27]"
                >
                  Hubungi Kami
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.5);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.8);
        }
      `}</style>
    </section>
  );
}