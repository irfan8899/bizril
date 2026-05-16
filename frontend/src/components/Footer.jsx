import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0b1220] text-white overflow-hidden">

      {/* GLOW */}
      <div className="absolute left-[-120px] bottom-[-50px] w-[300px] h-[300px] bg-[#00b0f0]/10 blur-[140px] rounded-full"></div>
      <div className="absolute right-[-120px] top-[0px] w-[300px] h-[300px] bg-[#C9A86A]/10 blur-[140px] rounded-full"></div>

      <div className="relative px-6 py-20 mx-auto max-w-7xl">

        {/* TOP */}
        <div className="grid gap-12 md:grid-cols-5">

          {/* BRAND */}
          <div className="md:col-span-2">

            <h2 className="text-2xl font-semibold tracking-wide">
              Biz<span className="text-gray-400">RIL</span>
            </h2>

            <div className="w-12 h-[2px] bg-[#C9A86A] mt-5"></div>

            <p className="max-w-sm mt-6 leading-relaxed text-gray-400">
              Platform layanan pemesanan fasilitas kampus yang dirancang untuk
              kebutuhan profesional, institusi, dan event berskala besar.
            </p>

          </div>

          {/* MENU */}
          <div>
            <h3 className="mb-5 text-sm tracking-wide text-gray-400 uppercase">
              Layanan
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/">Gedung Serbaguna</Link></li>
              <li><Link to="/">Ballroom</Link></li>
              <li><Link to="/">Ruang Meeting</Link></li>
              <li><Link to="/">Fasilitas Olahraga</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm tracking-wide text-gray-400 uppercase">
              Perusahaan
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/">Tentang Kami</Link></li>
              <li><Link to="/">Kerja Sama</Link></li>
              <li><Link to="/">Karier</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm tracking-wide text-gray-400 uppercase">
              Dukungan
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/">FAQ</Link></li>
              <li><Link to="/">Syarat & Ketentuan</Link></li>
              <li><Link to="/">Kebijakan Privasi</Link></li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="flex flex-col items-center justify-between gap-6 pt-6 mt-16 border-t border-white/10 md:flex-row">

          {/* COPYRIGHT */}
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} BizRIL. All rights reserved.
          </p>

          {/* SOCIAL */}
          <div className="flex items-center gap-4">

            {[Linkedin, Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex items-center justify-center w-10 h-10 transition border rounded-full border-white/10 hover:border-white hover:bg-white hover:text-black"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}

          </div>

        </div>

      </div>
    </footer>
  );
}