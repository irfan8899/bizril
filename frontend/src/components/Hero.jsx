import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightIcon,
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

// Image imports
import gedung from "../assets/images/weding.png";
import ballroom from "../assets/images/gdk.jpeg";
import lapangan from "../assets/images/sp.jpeg";
import mobil from "../assets/images/mobil.png";

const slides = [
  {
    title: "Sewa Fasilitas Premium",
    subtitle: "Wedding & Event",
    desc: "Untuk event, bisnis, dan kebutuhan profesional Anda dengan standar kualitas tertinggi",
    image: gedung,
    features: ["Kapasitas 1000+", "Dekorasi Eksklusif", "Sound System Pro"],
  },
  {
    title: "Gedung & Ballroom Eksklusif",
    subtitle: "Corporate & MICE",
    desc: "Pilihan terbaik untuk pernikahan dan acara resmi dengan nuansa mewah dan elegan",
    image: ballroom,
    features: ["AC Sentral", "LED Wall 4K", "Ruang VIP"],
  },
  {
    title: "Lapangan Standar Profesional",
    subtitle: "Sports Facility",
    desc: "Fasilitas olahraga terbaik dengan kualitas premium untuk latihan dan kompetisi",
    image: lapangan,
    features: ["Lampu LED", "Tribun Penonton", "Loker & Kamar Ganti"],
  },
  {
    title: "Sewa Kendaraan Operasional",
    subtitle: "Transportation",
    desc: "Transportasi nyaman untuk kebutuhan pribadi & bisnis dengan driver profesional",
    image: mobil,
    features: ["Armada Terbaru", "Asuransi Lengkap", "24/7 Support"],
  },
];

export default function Hero() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  const duration = 6000;

  // Preload images
  useEffect(() => {
    const preloadLink = document.createElement("link");
    preloadLink.rel = "preload";
    preloadLink.as = "image";
    preloadLink.href = slides[0].image;
    document.head.appendChild(preloadLink);

    return () => {
      if (document.head.contains(preloadLink)) {
        document.head.removeChild(preloadLink);
      }
    };
  }, []);

  // Auto slide
  useEffect(() => {
    if (!isAutoPlaying || isHovering) return;
    
    const slideInterval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, duration);

    return () => clearInterval(slideInterval);
  }, [isAutoPlaying, isHovering]);

  // Progress bar
  useEffect(() => {
    if (!isAutoPlaying || isHovering) return;
    
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
    }, duration / 100);

    return () => clearInterval(timer);
  }, [current, isAutoPlaying, isHovering]);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  }, []);

  const goToSlide = useCallback((index) => {
    setCurrent(index);
    setProgress(0);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-center bg-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: "translateZ(0)",
            }}
          />
        ))}
      </div>

      {/* Dark Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/5 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_100%)] opacity-60" />

      {/* Content */}
      <div className="relative z-10 flex items-center w-full h-full">
        <div className="w-full px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border rounded-full bg-white/10 backdrop-blur-sm border-white/20">
                  <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
                    {slides[current].subtitle}
                  </span>
                </div>

                {/* Title */}
                <h1 
                  className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {slides[current].title}
                </h1>

                {/* Description */}
                <p className="max-w-lg mt-4 text-base text-gray-300 md:text-lg">
                  {slides[current].desc}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-4 mt-6">
                  {slides[current].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      <span className="text-sm text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 mt-8 sm:flex-row">
                  <button
                    onClick={() => navigate("/booking")}
                    className="group relative px-6 py-3 overflow-hidden rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-black font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/30 hover:scale-105"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Mulai Sewa
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                  <button
                    onClick={() => navigate("/layanan")}
                    className="px-6 py-3 text-sm font-medium text-white transition-all duration-300 border rounded-full backdrop-blur-sm bg-white/10 border-white/20 hover:bg-white/20"
                  >
                    Lihat Katalog
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute z-20 p-2 text-white transition-all rounded-full left-4 bg-black/30 backdrop-blur-sm hover:bg-black/50 hover:scale-110 md:left-8"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute z-20 p-2 text-white transition-all rounded-full right-4 bg-black/30 backdrop-blur-sm hover:bg-black/50 hover:scale-110 md:right-8"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 z-20 w-full px-4 pb-6 md:px-8">
        <div className="flex gap-1.5 mx-auto max-w-2xl">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className="flex-1 cursor-pointer group"
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className="h-[2px] bg-white/20 rounded-full overflow-hidden transition-all duration-300 group-hover:h-[3px]">
                <div
                  className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] transition-all duration-200 ease-linear"
                  style={{
                    width: i === current ? `${progress}%` : i < current ? "100%" : "0%",
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Auto Play Toggle */}
      <button
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="absolute z-20 p-2 text-white rounded-full bottom-24 right-4 bg-black/30 backdrop-blur-sm hover:bg-black/50 md:bottom-8 md:right-8"
        aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        {isAutoPlaying ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ) : (
          <PlayIcon className="w-4 h-4" />
        )}
      </button>

      {/* Scroll Indicator */}
      <div className="absolute z-20 hidden transform -translate-x-1/2 bottom-8 left-1/2 md:block">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-wider text-gray-400 uppercase">Scroll</span>
          <div className="flex justify-center w-5 h-8 border rounded-full border-white/30">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 mt-1 rounded-full bg-[#D4AF37]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}