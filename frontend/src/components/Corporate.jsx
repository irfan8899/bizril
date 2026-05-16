import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  TrophyIcon,
  ArrowPathIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

const data = [
  {
    title: "Layanan Bizril",
    desc: "Jelajahi berbagai fasilitas kampus seperti gedung, lapangan, dan layanan profesional dengan standar kualitas tertinggi.",
    icon: BuildingOfficeIcon,
    color: "from-blue-500 to-cyan-500",
    stat: "50+ Venue",
  },
  {
    title: "Gedung Serbaguna",
    desc: "Cocok untuk seminar, wisuda, dan acara skala besar dengan kapasitas hingga 1000+ orang dan fasilitas premium.",
    icon: TrophyIcon,
    color: "from-purple-500 to-pink-500",
    stat: "Kapasitas 1000+",
  },
  {
    title: "Lapangan Olahraga",
    desc: "Fasilitas olahraga modern untuk berbagai kegiatan, dilengkapi dengan lampu LED, tribun, dan ruang ganti.",
    icon: TrophyIcon,
    color: "from-green-500 to-emerald-500",
    stat: "Standar Internasional",
  },
];

export default function Corporate() {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % data.length);
  };
  
  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  const goToSlide = (idx) => {
    setDirection(idx > index ? 1 : -1);
    setIndex(idx);
  };

  // Auto play dengan cleanup
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, index]);

  const CurrentIcon = data[index].icon;
  const NextIcon = data[(index + 1) % data.length].icon;
  const NextNextIcon = data[(index + 2) % data.length].icon;

  return (
    <section className="relative w-full py-20 overflow-hidden md:py-28 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-20 right-10 w-[300px] h-[300px] bg-[#D4AF37]/5 blur-[120px] rounded-full" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />
        <div className="absolute top-1/3 left-0 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
        <div className="absolute bottom-1/3 right-0 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 mb-12 md:flex-row md:items-end md:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
              <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
                Corporate Highlight
              </span>
            </div>

            <h2
              className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Layanan{" "}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
                Unggulan
              </span>
              <br />
              Bizril
            </h2>

            <div className="w-16 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mt-4" />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`p-2 rounded-full transition-all duration-300 ${
                isAutoPlaying ? "bg-[#D4AF37] text-black" : "bg-gray-200 text-gray-600"
              }`}
            >
              <ArrowPathIcon className={`w-4 h-4 ${isAutoPlaying ? "animate-spin" : ""}`} />
            </button>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="p-3 transition-all duration-300 border border-gray-300 rounded-xl hover:bg-gray-100 hover:border-[#D4AF37] hover:scale-105"
              >
                <ChevronLeftIcon className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={next}
                className="p-3 transition-all duration-300 bg-[#D4AF37] rounded-xl hover:bg-[#C59B27] hover:scale-105 shadow-md"
              >
                <ChevronRightIcon className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
          
          {/* Main Card */}
          <motion.div
            key={index}
            initial={{ opacity: 0, x: direction * 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -50, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative lg:flex-1 group"
          >
            <div className="relative h-[380px] lg:h-[420px] bg-gradient-to-br from-[#0F1F1C] to-[#0A1A16] rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.15),transparent_70%)]" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 group-hover:ring-[#D4AF37]/30 transition-all duration-500" />
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#D4AF37]/5 blur-2xl" />

              <div className="relative z-10 flex flex-col justify-between h-full p-8">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#C59B27]/10 flex items-center justify-center mb-6 border border-[#D4AF37]/30">
                    <CurrentIcon className="w-7 h-7 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white lg:text-3xl">
                    {data[index].title}
                  </h3>
                  <div className="w-12 h-[2px] bg-[#D4AF37] my-4" />
                  <p className="text-sm leading-relaxed text-gray-300 lg:text-base">
                    {data[index].desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <StarIcon className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-sm text-gray-400">{data[index].stat}</span>
                  </div>
                  <div className="flex gap-1">
                    {data.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => goToSlide(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === index
                            ? "w-6 bg-[#D4AF37]"
                            : "w-1.5 bg-white/30 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Preview Cards */}
          <div className="hidden gap-4 lg:flex lg:flex-col">
            {/* Preview 1 */}
            <motion.div
              whileHover={{ scale: 1.02, x: -4 }}
              onClick={next}
              className="relative w-[280px] h-[180px] bg-white rounded-2xl p-5 border border-gray-200 cursor-pointer group hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-full" />
              <NextIcon className="w-8 h-8 text-[#D4AF37] mb-3" />
              <h4 className="font-semibold text-gray-900">
                {data[(index + 1) % data.length].title}
              </h4>
              <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                {data[(index + 1) % data.length].desc.substring(0, 80)}...
              </p>
              <div className="absolute transition-opacity opacity-0 bottom-4 right-4 group-hover:opacity-100">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center">
                  <ChevronRightIcon className="w-4 h-4 text-black" />
                </div>
              </div>
            </motion.div>

            {/* Preview 2 */}
            <motion.div
              whileHover={{ scale: 1.02, x: -4 }}
              onClick={() => goToSlide((index + 2) % data.length)}
              className="relative w-[280px] h-[160px] bg-white/80 rounded-2xl p-5 border border-gray-200 cursor-pointer group hover:shadow-lg transition-all duration-300"
            >
              <NextNextIcon className="w-6 h-6 mb-2 text-gray-400" />
              <h4 className="text-sm font-medium text-gray-700">
                {data[(index + 2) % data.length].title}
              </h4>
              <p className="mt-1 text-xs text-gray-400 line-clamp-2">
                {data[(index + 2) % data.length].desc.substring(0, 70)}...
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mobile Indicators */}
        <div className="flex justify-center gap-2 mt-8 lg:hidden">
          {data.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === index
                  ? "w-8 bg-[#D4AF37]"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <div className="mt-6 text-center lg:hidden">
          <p className="text-xs text-gray-400">Geser untuk melihat layanan lainnya →</p>
        </div>
      </div>
    </section>
  );
}