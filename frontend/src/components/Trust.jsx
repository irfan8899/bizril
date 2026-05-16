// frontend/src/components/Trust.jsx
import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  TrophyIcon,
  UserGroupIcon,
  UsersIcon,
  CalendarIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const increment = end / (duration / 16);
      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(counter);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(counter);
    }
  }, [isInView, end, duration, hasAnimated]);

  return <span ref={ref}>{count}</span>;
}

export default function Trust() {  // ← Pastikan nama export default "Trust"
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const statsData = [
    { value: 150, label: "Event & Kegiatan", icon: TrophyIcon, suffix: "+" },
    { value: 50, label: "Mitra Kerja Sama", icon: UserGroupIcon, suffix: "+" },
    { value: 1000, label: "Pengguna Layanan", icon: UsersIcon, suffix: "+" },
    { value: 5, label: "Tahun Pengalaman", icon: CalendarIcon, suffix: "+" },
  ];

  return (
    <section ref={sectionRef} className="relative w-full py-20 overflow-hidden md:py-28 lg:py-32 bg-gradient-to-b from-[#0A1A16] to-[#0F1F1C]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.12),transparent_60%)]" />
      
      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border rounded-full bg-white/5 backdrop-blur-sm border-white/10">
            <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-medium tracking-wider text-[#D4AF37] uppercase">Our Achievements</span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl" style={{ fontFamily: "Playfair Display, serif" }}>
            Dipercaya oleh{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent">Banyak Mitra</span>
          </h2>
          
          <div className="flex justify-center mt-6">
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                <div className="relative p-6 text-center rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-[#D4AF37]/30">
                  <div className="absolute transform -translate-x-1/2 -top-5 left-1/2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C59B27]/20 flex items-center justify-center border border-[#D4AF37]/30 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
                      <Counter end={stat.value} duration={2000} />
                      <span className="text-[#D4AF37]">{stat.suffix}</span>
                    </h3>
                  </div>
                  <p className="mt-3 text-sm font-medium text-gray-400">{stat.label}</p>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent rounded-full group-hover:w-20 transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}