import { useState } from "react";
import Footer from "../../components/Footer";

export default function Custom() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    kebutuhan: "",
    detail: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nomorWA = "6285159722269";

    const message = `
Halo BizRIL

Saya ingin mengajukan layanan custom:

Nama: ${form.name}
No HP: ${form.phone}
Kebutuhan: ${form.kebutuhan}
Detail: ${form.detail}
    `;

    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative flex flex-col min-h-screen overflow-hidden text-white bg-[#071a16]">

      {/* 🌿 GREEN GLOW */}
      <div className="absolute left-[-120px] top-[-80px] w-[400px] h-[400px] bg-[#1f7a63]/20 blur-[140px] rounded-full"></div>
      <div className="absolute right-[-120px] bottom-[-80px] w-[400px] h-[400px] bg-[#C9A86A]/10 blur-[160px] rounded-full"></div>

      {/* GRID TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* CONTENT */}
      <div className="relative flex items-center justify-center flex-1 px-6 py-20">

        <div className="grid items-center w-full max-w-6xl gap-12 md:grid-cols-2">

          {/* LEFT */}
          <div>

            <p className="text-xs tracking-[0.6em] text-[#C9A86A] uppercase">
              BizRIL Custom Service
            </p>

            <h1
              className="mt-6 text-4xl font-semibold leading-tight md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Punya Kebutuhan Khusus?
            </h1>

            <p className="mt-6 text-gray-300">
              Ajukan kebutuhan custom Anda, tim kami akan langsung membantu
              dan menghubungi melalui WhatsApp dengan respon cepat dan profesional.
            </p>

            <div className="mt-8 space-y-3 text-sm text-gray-300">
              <p>✔ Event custom & eksklusif</p>
              <p>✔ Sewa fasilitas khusus</p>
              <p>✔ Kerjasama instansi</p>
              <p>✔ Request kebutuhan lainnya</p>
            </div>

          </div>

          {/* FORM */}
          <div className="relative p-8 border border-white/10 backdrop-blur-xl rounded-3xl bg-white/5">

            {/* GOLD TOP LINE */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C9A86A] to-transparent"></div>

            <h3 className="mb-6 text-lg font-semibold text-white">
              Kirim Request via WhatsApp
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                name="name"
                placeholder="Nama Lengkap"
                onChange={handleChange}
                className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-xl focus:outline-none focus:border-[#C9A86A]"
                required
              />

              <input
                name="phone"
                placeholder="No HP / WhatsApp"
                onChange={handleChange}
                className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-xl focus:outline-none focus:border-[#C9A86A]"
                required
              />

              <input
                name="kebutuhan"
                placeholder="Jenis kebutuhan"
                onChange={handleChange}
                className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-xl focus:outline-none focus:border-[#C9A86A]"
              />

              <textarea
                name="detail"
                placeholder="Jelaskan kebutuhan Anda..."
                onChange={handleChange}
                className="w-full h-28 px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-xl focus:outline-none focus:border-[#C9A86A]"
              />

              <button className="w-full py-3 mt-2 font-semibold text-black transition bg-[#C9A86A] rounded-xl hover:scale-[1.02] hover:shadow-[0_10px_40px_rgba(201,168,106,0.4)]">
                Kirim ke WhatsApp
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* FOOTER MINI */}
      <div className="pb-6 text-xs text-center text-gray-400">
        © BizRIL Custom Service
      </div>

    </section>
  );
}