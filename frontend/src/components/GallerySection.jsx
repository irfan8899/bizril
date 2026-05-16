import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  SparklesIcon,
  PhotoIcon,
  PlayIcon,
  PauseIcon,
} from "@heroicons/react/24/outline";

export default function GalleryDoubleSlider() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [isPlaying, setIsPlaying] = useState(true);

  const photosTop = [
    "/gallery/g1.jpg",
    "/gallery/g2.jpg",
    "/gallery/g3.jpg",
    "/gallery/g4.jpg",
  ];

  const photosBottom = [
    "/gallery/g5.jpg",
    "/gallery/g6.jpg",
    "/gallery/g7.jpg",
    "/gallery/g8.jpg",
  ];

  const extendedTop = [...photosTop, ...photosTop, ...photosTop];
  const extendedBottom = [...photosBottom, ...photosBottom, ...photosBottom];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 overflow-hidden bg-gradient-to-b from-[#0A1A16] to-[#0F1F1C] md:py-20"
    >
      <div className="absolute inset-0">
        <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-[#D4AF37]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-80px] right-[-80px] w-[250px] h-[250px] bg-[#D4AF37]/10 blur-[120px] rounded-full" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M20 20v-4h-4v4h-4v4h4v4h4v-4h4v-4h-4zm0-20V0h-4v4h-4v4h4v4h4V8h4V4h-4zM0 20v-4H-4v4h-4v4h4v4h4v-4h4v-4H0zm0-20V0h-4v4h-4v4h4v4h4V8h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />
      </div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border rounded-full bg-white/5 backdrop-blur-sm border-white/10">
            <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
              Gallery
            </span>
          </div>

          <h2
            className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Ruangan &{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">
              Acara
            </span>
          </h2>

          <p className="max-w-lg mx-auto mt-2 text-sm text-gray-400">
            Dokumentasi momen terbaik dari berbagai event dan fasilitas premium kami
          </p>

          <div className="flex justify-center mt-4">
            <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
          </div>
        </motion.div>

        <div className="flex justify-end mb-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
          >
            {isPlaying ? (
              <>
                <PauseIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-xs text-gray-300">Pause</span>
              </>
            ) : (
              <>
                <PlayIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-xs text-gray-300">Play</span>
              </>
            )}
          </button>
        </div>

        <div className="overflow-hidden rounded-xl">
          <div
            className={`flex gap-4 ${isPlaying ? "animate-scroll-right" : ""}`}
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          >
            {extendedTop.map((img, index) => (
              <GalleryCard key={`top-${index}`} img={img} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl">
          <div
            className={`flex gap-4 ${isPlaying ? "animate-scroll-left" : ""}`}
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          >
            {extendedBottom.map((img, index) => (
              <GalleryCard key={`bottom-${index}`} img={img} index={index} isBottom />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollRight {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }

        @keyframes scrollLeft {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-right {
          animation: scrollRight 50s linear infinite;
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .animate-scroll-left {
          animation: scrollLeft 50s linear infinite;
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .animate-scroll-right:hover,
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

function GalleryCard({ img, index }) {
  const [imageError, setImageError] = useState(false);
  const fallbackImage = `https://picsum.photos/400/280?random=${index}`;

  return (
    <div className="relative flex-shrink-0 cursor-pointer group" style={{ width: "340px", height: "220px" }}>
      <div className="relative w-full h-full overflow-hidden shadow-lg rounded-xl">
        <img
          src={imageError ? fallbackImage : img}
          alt={`Gallery ${index}`}
          className="object-cover w-full h-full transition-all duration-700 group-hover:scale-110"
          loading="lazy"
          onError={() => setImageError(true)}
        />

        <div className="absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70 group-hover:opacity-100" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-tr from-[#D4AF37]/20 via-transparent to-transparent" />
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-[#D4AF37]/40 transition-all duration-300" />

        <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 opacity-0 group-hover:opacity-100">
          <div className="text-center transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
            <PhotoIcon className="w-6 h-6 mx-auto text-[#D4AF37] mb-1" />
            <p className="text-xs font-medium text-white">View Gallery</p>
            <div className="w-6 h-[1px] bg-[#D4AF37] mx-auto mt-1" />
          </div>
        </div>

        <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-black/50 backdrop-blur-sm">
          <span className="text-[8px] text-white/70">#{String(index + 1).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}