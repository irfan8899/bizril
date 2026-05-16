import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function PromoBanner() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Pre-define image dimensions untuk prevent CLS
  const bannerStyle = {
    minHeight: '85vh',
    backgroundColor: '#0A1A16', // fallback color
  };

  return (
    <section 
      className="relative w-full overflow-hidden text-white"
      style={bannerStyle}
    >
      {/* Fixed aspect ratio container untuk prevent CLS */}
      <div className="absolute inset-0 bg-[#0A1A16]">
        {/* Image with loading="eager" untuk LCP */}
        <img
          src={imageError ? "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1920&q=80" : "/images/sp.jpeg"}
          alt="BizRIL Premium Services"
          className={`absolute inset-0 object-cover w-full h-full transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="eager"
          width="1920"
          height="1080"
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageError(true);
            setImageLoaded(true);
          }}
          style={{ objectPosition: 'center' }}
        />
        
        {/* Skeleton loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A16] to-[#1A2F2A] animate-pulse" />
        )}
      </div>

      {/* Dark Overlay - Lebih ringan */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      
      {/* Gold Glow - Lebih kecil */}
      <div className="absolute right-[5%] top-[40%] w-[200px] h-[200px] bg-[#D4AF37]/15 blur-[100px] rounded-full pointer-events-none" />

      {/* Content - Dengan fixed padding prevent shift */}
      <div className="relative z-10 flex items-center h-full px-5 py-20 md:px-16">
        <div className="w-full max-w-xl">
          {/* Label */}
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-medium">
            Mulai Sekarang
          </p>

          {/* Title */}
          <h2
            className="mt-4 text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Siap Menggunakan
            <br /> Layanan BizRIL?
          </h2>

          {/* Line - Fixed width prevent shift */}
          <div className="w-12 h-[2px] bg-[#D4AF37] mt-5" />

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-gray-300 md:text-base">
            Kelola kebutuhan event dan fasilitas Anda dengan sistem yang profesional,
            transparan, dan terpercaya.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/booking"
              className="px-6 py-2.5 bg-[#D4AF37] text-black font-semibold rounded-full text-sm
              hover:scale-105 hover:shadow-[0_5px_20px_rgba(212,175,55,0.4)]
              transition-all duration-300 inline-block"
            >
              Mulai Booking
            </Link>

            <Link
              to="/tentang"
              className="px-6 py-2.5 text-sm transition border rounded-full border-white/30 hover:bg-white/10 inline-block"
            >
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}