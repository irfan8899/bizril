import { useEffect, useState } from "react";
import Footer from "../../components/Footer";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // sementara dummy (nanti bisa dari API)
    setBlogs([
      {
        id: 1,
        title: "Tips Memilih Gedung untuk Event Profesional",
        image: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302a",
        date: "10 Mei 2026",
      },
      {
        id: 2,
        title: "Keuntungan Menggunakan Venue Kampus",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        date: "8 Mei 2026",
      },
      {
        id: 3,
        title: "Persiapan Event agar Lebih Profesional",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
        date: "5 Mei 2026",
      },
    ]);
  }, []);

  return (
    <section className="bg-white">

      {/* HERO */}
      <div className="max-w-5xl px-6 py-32 mx-auto text-center">

        <p className="text-xs tracking-[0.6em] text-gray-400 uppercase">
          BizRIL Insight
        </p>

        <h1 className="mt-6 text-5xl font-semibold leading-tight">
          Artikel & Insight
        </h1>

        <p className="max-w-xl mx-auto mt-6 text-gray-500">
          Informasi, tips, dan panduan seputar event, bisnis, dan penggunaan fasilitas kampus.
        </p>

      </div>

      {/* FEATURED */}
      {blogs[0] && (
        <div className="max-w-6xl px-6 mx-auto mb-32">

          <div className="grid items-center gap-16 md:grid-cols-2">

            <img
              src={blogs[0].image}
              className="object-cover w-full h-[380px] rounded-2xl"
            />

            <div>

              <p className="text-xs tracking-[0.4em] text-gray-400 uppercase">
                Featured Article
              </p>

              <h2 className="mt-4 text-3xl font-semibold">
                {blogs[0].title}
              </h2>

              <p className="mt-4 text-gray-500">
                Artikel pilihan yang membahas strategi dan tips dalam menyelenggarakan event profesional.
              </p>

              <p className="mt-6 text-sm text-gray-400">
                {blogs[0].date}
              </p>

              <button className="mt-6 text-sm underline underline-offset-4">
                Baca Artikel →
              </button>

            </div>

          </div>

        </div>
      )}

      {/* LIST */}
      <div className="max-w-6xl px-6 pb-32 mx-auto">

        <div className="grid gap-10 md:grid-cols-3">

          {blogs.slice(1).map((blog) => (
            <div key={blog.id} className="group">

              <div className="overflow-hidden rounded-xl">
                <img
                  src={blog.image}
                  className="object-cover w-full transition duration-500 h-60 group-hover:scale-105"
                />
              </div>

              <div className="mt-4">

                <h3 className="font-semibold leading-snug">
                  {blog.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {blog.date}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* TRUST */}
      <div className="py-20 text-center bg-gray-50">

        <h2 className="text-2xl font-semibold">
          Insight untuk Pengambilan Keputusan yang Lebih Baik
        </h2>

        <p className="mt-3 text-gray-500">
          Konten disusun untuk membantu Anda merencanakan event secara profesional.
        </p>

      </div>

      <Footer />
    </section>
  );
}