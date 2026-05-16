import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  ChatBubbleLeftRightIcon,  // Ganti QuoteIcon dengan ini
} from "@heroicons/react/24/outline";

export default function Testimonials() {
  const reviews = [
    {
      name: "PT Lampung Event Organizer",
      role: "Event Management",
      text: "BizRIL memberikan pengalaman penyewaan venue yang profesional dengan fasilitas lengkap dan standar pelayanan tinggi. Sangat direkomendasikan untuk event skala besar!",
      image: "https://i.pravatar.cc/100?img=1",
      rating: 5,
    },
    {
      name: "Universitas Negeri Lampung",
      role: "Institusi Pendidikan",
      text: "Kolaborasi berjalan sangat baik dengan sistem yang terstruktur dan transparan. Tim responsif dan profesional dalam menangani kebutuhan kami.",
      image: "https://i.pravatar.cc/100?img=2",
      rating: 5,
    },
    {
      name: "CV Mitra Kreasi Nusantara",
      role: "Corporate Partner",
      text: "Proses booking cepat, jelas, dan efisien untuk kebutuhan event profesional. Layanan pelanggan yang sangat membantu.",
      image: "https://i.pravatar.cc/100?img=3",
      rating: 5,
    },
    {
      name: "Lampung Creative Festival",
      role: "Event Nasional",
      text: "Venue sangat mendukung kesuksesan acara kami dengan fasilitas modern. Tim yang profesional dan membantu dari awal hingga akhir.",
      image: "https://i.pravatar.cc/100?img=4",
      rating: 5,
    },
  ];

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, active]);

  const next = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToSlide = (index) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  return (
    <section className="relative w-full py-20 overflow-hidden md:py-28 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gold Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[150px] rounded-full" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#D4AF37]/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#D4AF37]/5 blur-[100px] rounded-full" />
        
        {/* Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />

        {/* Decorative Lines */}
        <div className="absolute top-1/4 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      </div>

      <div className="relative max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
            <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
              Testimonials
            </span>
          </div>

          <h2
            className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Apa Kata{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
              Klien Kami
            </span>
          </h2>

          <p className="max-w-xl mx-auto mt-3 text-sm text-gray-500">
            Pengalaman nyata dari mitra dan klien yang telah menggunakan layanan BizRIL
          </p>

          {/* <div className="flex justify-center mt-4">
            <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
          </div> */}
        </div>

        {/* Main Testimonial Card */}
        <div className="relative">
          {/* Quote Icon Background */}
          <div className="absolute top-0 -translate-x-1/2 -translate-y-1/2 left-1/2">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-lg">
              <ChatBubbleLeftRightIcon className="w-6 h-6 text-black" />
            </div>
          </div>

          {/* Card */}
          <div className="relative pt-8 pb-10 bg-white border border-gray-100 shadow-xl rounded-2xl">
            {/* Rating Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(reviews[active].rating)].map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
              ))}
            </div>

            {/* Testimonial Text */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: direction * 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction * -20 }}
                transition={{ duration: 0.4 }}
                className="px-6 md:px-12"
              >
                <p className="text-lg leading-relaxed text-center text-gray-700 md:text-xl lg:text-2xl">
                  “{reviews[active].text}”
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Divider */}
            <div className="w-12 h-[2px] bg-gradient-to-r from-[#D4AF37] to-transparent mx-auto my-6" />

            {/* Profile */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center gap-4"
              >
                <img
                  src={reviews[active].image}
                  alt={reviews[active].name}
                  className="object-cover w-12 h-12 rounded-full ring-2 ring-[#D4AF37] ring-offset-2"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">
                    {reviews[active].name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {reviews[active].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 p-2 rounded-full bg-white shadow-md border border-gray-200 hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 p-2 rounded-full bg-white shadow-md border border-gray-200 hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i
                  ? "w-8 bg-[#D4AF37]"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Auto Play Toggle */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-xs text-gray-400 hover:text-[#D4AF37] transition-colors"
          >
            {isAutoPlaying ? "⏸ Pause Auto-rotate" : "▶ Start Auto-rotate"}
          </button>
        </div>
      </div>
    </section>
  );
}