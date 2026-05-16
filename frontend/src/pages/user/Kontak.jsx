export default function Kontak() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-5xl px-6 mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-semibold text-gray-900">
          Hubungi Kami
        </h1>

        <div className="w-16 h-[2px] bg-[#C9A86A] mt-4"></div>

        <p className="mt-6 text-gray-500">
          Tim BizRIL siap membantu kebutuhan Anda terkait pemesanan fasilitas
          dan layanan profesional.
        </p>

        {/* GRID */}
        <div className="grid gap-10 mt-12 md:grid-cols-2">

          {/* INFO */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-400">Alamat</p>
              <p className="font-medium text-gray-800">
                UIN Raden Intan Lampung, Bandar Lampung
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="font-medium text-gray-800">
                bizril@email.com
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">WhatsApp</p>
              <p className="font-medium text-gray-800">
                +62 812-xxxx-xxxx
              </p>
            </div>
          </div>

          {/* FORM */}
          <form className="space-y-4">

            <input
              placeholder="Nama"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#C9A86A]"
            />

            <input
              placeholder="Email"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#C9A86A]"
            />

            <textarea
              placeholder="Pesan"
              rows="4"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#C9A86A]"
            />

            <button
              className="px-8 py-3 text-white bg-black rounded-full hover:opacity-90"
            >
              Kirim Pesan
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}