import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  PhotoIcon,
  CalendarIcon,
  MapPinIcon,
  TagIcon,
  ArrowPathIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    type: "EVENT"
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/events/public");
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.description) {
      alert("Judul dan deskripsi wajib diisi");
      return;
    }
    
    try {
      setSubmitting(true);
      const fd = new FormData();
      Object.keys(form).forEach(k => fd.append(k, form[k]));
      if (image) fd.append("image", image);

      if (editing) {
        await api.put(`/events/${editing.id}`, fd);
      } else {
        await api.post("/events", fd);
      }

      resetForm();
      fetchEvents();
    } catch (err) {
      alert("Gagal menyimpan event");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus event ini?")) return;
    try {
      await api.delete(`/events/${id}`);
      fetchEvents();
    } catch (err) {
      alert("Gagal menghapus event");
    }
  };

  const handleEdit = (e) => {
    setEditing(e);
    setForm({
      title: e.title,
      description: e.description,
      date: e.date?.slice(0, 10),
      location: e.location || "",
      type: e.type
    });
    setPreview(`http://localhost:5000${e.image}`);
    setImage(null);
  };

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      date: "",
      location: "",
      type: "EVENT"
    });
    setImage(null);
    setPreview(null);
  };

  // Filter events
  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.description?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "ALL" || e.type === typeFilter;
    return matchesSearch && matchesType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEvents = filteredEvents.slice(startIndex, startIndex + itemsPerPage);

  const typeLabels = {
    EVENT: { label: "Event", color: "from-purple-500 to-pink-500", bgColor: "bg-purple-500/20", borderColor: "border-purple-500/30" },
    BERITA: { label: "Berita", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500/20", borderColor: "border-blue-500/30" }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Event & Berita</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Kelola event dan berita kampus</p>
          </div>
          
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button
              onClick={fetchEvents}
              disabled={loading}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Form Section */}
        <div className="grid gap-8 mb-8 lg:grid-cols-3">
          {/* Form Card */}
          <div className="lg:col-span-1">
            <div className="sticky p-6 border top-24 rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">
                  {editing ? "Edit Event" : "Tambah Event Baru"}
                </h2>
                {editing && (
                  <button
                    onClick={resetForm}
                    className="px-3 py-1 text-xs text-gray-400 transition-colors rounded-lg bg-gray-500/20 hover:bg-gray-500/30"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Judul</label>
                  <input
                    placeholder="Masukkan judul event"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Deskripsi</label>
                  <textarea
                    placeholder="Deskripsi event"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block mb-1.5 text-xs text-gray-400">Tanggal</label>
                    <div className="relative">
                      <CalendarIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                      <input
                        type="date"
                        value={form.date}
                        onChange={e => setForm({ ...form, date: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1.5 text-xs text-gray-400">Lokasi</label>
                    <div className="relative">
                      <MapPinIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                      <input
                        placeholder="Lokasi"
                        value={form.location}
                        onChange={e => setForm({ ...form, location: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Tipe</label>
                  <select
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="EVENT">Event</option>
                    <option value="BERITA">Berita</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Gambar</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setImage(file);
                      if (file) setPreview(URL.createObjectURL(file));
                    }}
                    className="w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#D4AF37]/20 file:text-[#D4AF37] hover:file:bg-[#D4AF37]/30 cursor-pointer"
                  />
                </div>

                {/* Image Preview */}
                <div className="overflow-hidden border rounded-xl bg-black/40 border-white/10">
                  {preview ? (
                    <img src={preview} className="object-cover w-full h-40" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-40">
                      <PhotoIcon className="w-10 h-10 text-gray-600" />
                      <p className="mt-2 text-xs text-gray-500">Preview gambar</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full py-2.5 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-all hover:scale-105 disabled:opacity-50"
                >
                  {submitting ? "Menyimpan..." : editing ? "Update Event" : "Tambah Event"}
                </button>
              </div>
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-2">
            {/* Search & Filter */}
            <div className="flex flex-col gap-4 mb-6 md:flex-row">
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Cari event atau berita..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              
              <div className="flex gap-2">
                {["ALL", "EVENT", "BERITA"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setTypeFilter(type);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 text-sm rounded-lg transition-all ${
                      typeFilter === type
                        ? "bg-[#D4AF37] text-black"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    {type === "ALL" ? "Semua" : type === "EVENT" ? "Event" : "Berita"}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
                <div className="w-10 h-10 border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
                <p className="mt-3 text-gray-400">Memuat data...</p>
              </div>
            )}

            {/* Events Grid */}
            {!loading && (
              <>
                {filteredEvents.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
                    <CalendarIcon className="w-16 h-16 text-gray-600" />
                    <p className="mt-3 text-gray-400">Tidak ada event atau berita</p>
                    <p className="text-sm text-gray-500">Tambahkan event baru menggunakan form di samping</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {paginatedEvents.map((event) => {
                        const typeConfig = typeLabels[event.type] || typeLabels.EVENT;
                        return (
                          <div
                            key={event.id}
                            className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                          >
                            {/* Image */}
                            <div className="relative h-48 overflow-hidden bg-black/40">
                              <img
                                src={`http://localhost:5000${event.image}`}
                                alt={event.title}
                                className="object-cover w-full h-full transition duration-500 group-hover:scale-110"
                              />
                              
                              {/* Type Badge */}
                              <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg ${typeConfig.bgColor} border ${typeConfig.borderColor}`}>
                                <span className={`text-xs font-medium ${typeConfig.color.replace("from-", "text-").split(" ")[0]}`}>
                                  {typeConfig.label}
                                </span>
                              </div>
                            </div>

                            {/* Content */}
                            <div className="p-4">
                              <div className="flex items-center gap-3 text-xs text-gray-400">
                                {event.date && (
                                  <div className="flex items-center gap-1">
                                    <CalendarIcon className="w-3 h-3" />
                                    <span>{new Date(event.date).toLocaleDateString("id-ID")}</span>
                                  </div>
                                )}
                                {event.location && (
                                  <div className="flex items-center gap-1">
                                    <MapPinIcon className="w-3 h-3" />
                                    <span className="line-clamp-1">{event.location}</span>
                                  </div>
                                )}
                              </div>

                              <h3 className="mt-2 font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                                {event.title}
                              </h3>
                              
                              <p className="mt-1 text-sm text-gray-400 line-clamp-2">
                                {event.description}
                              </p>

                              {/* Action Buttons */}
                              <div className="flex gap-2 pt-3 mt-4 border-t border-white/10">
                                <button
                                  onClick={() => handleEdit(event)}
                                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30 transition-colors"
                                >
                                  <PencilIcon className="w-3 h-3" />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(event.id)}
                                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-colors"
                                >
                                  <TrashIcon className="w-3 h-3" />
                                  Hapus
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-between mt-6">
                        <p className="text-sm text-gray-400">
                          Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredEvents.length)} dari {filteredEvents.length} event
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-2 text-gray-400 transition-colors border rounded-lg bg-white/5 border-white/10 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronLeftIcon className="w-4 h-4" />
                          </button>
                          <div className="flex gap-1">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                              let pageNum;
                              if (totalPages <= 5) {
                                pageNum = i + 1;
                              } else if (currentPage <= 3) {
                                pageNum = i + 1;
                              } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + i;
                              } else {
                                pageNum = currentPage - 2 + i;
                              }
                              return (
                                <button
                                  key={pageNum}
                                  onClick={() => setCurrentPage(pageNum)}
                                  className={`w-8 h-8 rounded-lg text-sm transition-colors ${
                                    currentPage === pageNum
                                      ? "bg-[#D4AF37] text-black"
                                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                                  }`}
                                >
                                  {pageNum}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="p-2 text-gray-400 transition-colors border rounded-lg bg-white/5 border-white/10 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronRightIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}