import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  PhotoIcon,
  BuildingOfficeIcon,
  UsersIcon,
  CurrencyDollarIcon,
  TagIcon,
  FireIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

export default function Units() {
  const [units, setUnits] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(9);

  const [form, setForm] = useState({
    serviceId: "",
    name: "",
    description: "",
    price: "",
    capacity: "",
    discountType: "",
    discountValue: "",
    isDiscountActive: false
  });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [newImages, setNewImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const load = async () => {
    try {
      setLoading(true);
      const [u, s] = await Promise.all([
        api.get("/units"),
        api.get("/services")
      ]);
      setUnits(u.data);
      setServices(s.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async () => {
    if (!form.serviceId || !form.name || !form.price) {
      alert("Service, Nama, dan Harga wajib diisi");
      return;
    }
    try {
      setSubmitting(true);
      const res = await api.post("/units", {
        serviceId: Number(form.serviceId),
        name: form.name,
        description: form.description,
        price: Number(form.price),
        capacity: form.capacity ? Number(form.capacity) : null,
        discountType: form.discountType || null,
        discountValue: form.discountValue ? Number(form.discountValue) : null,
        isDiscountActive: form.isDiscountActive
      });
      const unitId = res.data.data.id;

      if (images.length > 0) {
        const fd = new FormData();
        for (let i = 0; i < images.length; i++) {
          fd.append("images", images[i]);
        }
        await api.post(`/units/${unitId}/images`, fd);
      }

      setImages([]);
      setForm({
        serviceId: "",
        name: "",
        description: "",
        price: "",
        capacity: "",
        discountType: "",
        discountValue: "",
        isDiscountActive: false
      });

      load();
    } catch (err) {
      console.error(err);
      alert("Gagal tambah unit");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus unit ini?")) return;
    try {
      await api.delete(`/units/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus unit");
    }
  };

  const handleToggleStatus = async (unit) => {
    const newStatus = unit.status === "AVAILABLE" ? "MAINTENANCE" : "AVAILABLE";
    try {
      await api.patch(`/units/${unit.id}/status`, { status: newStatus });
      load();
    } catch (err) {
      console.error(err);
      alert("Gagal mengubah status unit");
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!confirm("Hapus gambar ini?")) return;
    try {
      await api.delete(`/units/images/${imageId}`);
      setEditData((prev) => ({
        ...prev,
        images: prev.images.filter((img) => img.id !== imageId)
      }));
    } catch {
      alert("Gagal hapus gambar");
    }
  };

  const handleOpenEdit = (unit) => {
    setEditData({
      ...unit,
      serviceId: unit.serviceId,
      description: unit.description || "",
      discountType: unit.discountType || "",
      discountValue: unit.discountValue || "",
      isDiscountActive: unit.isDiscountActive || false
    });
    setNewImages([]);
    setImagePreviews([]);
    setOpenEdit(true);
  };

  const handleUpdate = async () => {
    try {
      setSubmitting(true);
      await api.put(`/units/${editData.id}`, {
        serviceId: Number(editData.serviceId),
        name: editData.name,
        description: editData.description,
        price: Number(editData.price),
        capacity: editData.capacity ? Number(editData.capacity) : null,
        discountType: editData.discountType || null,
        discountValue: editData.discountValue ? Number(editData.discountValue) : null,
        isDiscountActive: editData.isDiscountActive
      });

      if (newImages.length > 0) {
        const fd = new FormData();
        for (let i = 0; i < newImages.length; i++) {
          fd.append("images", newImages[i]);
        }
        await api.post(`/units/${editData.id}/images`, fd);
      }

      setOpenEdit(false);
      setEditData(null);
      setNewImages([]);
      setImagePreviews([]);
      load();
    } catch (err) {
      console.error(err);
      alert("Update gagal");
    } finally {
      setSubmitting(false);
    }
  };

  const getFinalPrice = (unit) => {
    if (!unit.isDiscountActive) return unit.price;
    if (unit.discountType === "PERCENT") {
      return unit.price - (unit.price * unit.discountValue / 100);
    }
    return unit.price - unit.discountValue;
  };

  // Filter units
  const filteredUnits = units.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.service?.name?.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredUnits.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUnits = filteredUnits.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadge = (status) => {
    switch(status) {
      case "AVAILABLE":
        return { text: "Tersedia", color: "bg-green-500/20 text-green-400 border-green-500/30", icon: <CheckCircleIcon className="w-3 h-3" /> };
      case "MAINTENANCE":
        return { text: "Maintenance", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: <TagIcon className="w-3 h-3" /> };
      case "BOOKED":
        return { text: "Terbooking", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: <UsersIcon className="w-3 h-3" /> };
      default:
        return { text: status || "Unknown", color: "bg-gray-500/20 text-gray-400 border-gray-500/30", icon: <XCircleIcon className="w-3 h-3" /> };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Manajemen Unit</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Kelola unit/fasilitas yang tersedia untuk setiap layanan</p>
          </div>
          
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button
              onClick={load}
              disabled={loading}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Add Unit Form */}
        <div className="p-6 mb-8 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
          <h2 className="mb-4 text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Tambah Unit Baru</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Layanan</label>
              <select
                value={form.serviceId}
                onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">Pilih Layanan</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Nama Unit</label>
              <input
                placeholder="Contoh: Grand Ballroom A"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Harga</label>
              <input
                type="number"
                placeholder="Harga per sewa"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Kapasitas</label>
              <input
                type="number"
                placeholder="Kapasitas orang"
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
          </div>

          {/* DESKRIPSI UNIT */}
          <div className="mt-4">
            <label className="block mb-1.5 text-xs text-gray-400">Deskripsi Unit</label>
            <textarea
              placeholder="Contoh: Ballroom mewah dengan fasilitas AC, sound system, dan kapasitas 1000 orang. Cocok untuk pernikahan, seminar, dan acara corporate."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
            <p className="mt-1 text-xs text-gray-500">
              📝 Deskripsi akan ditampilkan di halaman detail unit
            </p>
          </div>

          <div className="grid gap-4 mt-4 md:grid-cols-3">
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Tipe Diskon</label>
              <select
                value={form.discountType}
                onChange={(e) => setForm({ ...form, discountType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">Tanpa Diskon</option>
                <option value="PERCENT">Persen (%)</option>
                <option value="FIXED">Nominal (Rp)</option>
              </select>
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Nilai Diskon</label>
              <input
                type="number"
                placeholder="Nilai diskon"
                value={form.discountValue}
                onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                disabled={!form.discountType}
              />
            </div>
            
            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isDiscountActive}
                  onChange={(e) => setForm({ ...form, isDiscountActive: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-black/40 text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <span className="text-sm text-gray-300">Aktifkan Diskon</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Gambar Unit</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setImages(e.target.files)}
                className="text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#D4AF37]/20 file:text-[#D4AF37] hover:file:bg-[#D4AF37]/30 cursor-pointer"
              />
              <p className="mt-1 text-xs text-gray-500">Bisa pilih beberapa gambar</p>
            </div>
            
            <button
              onClick={handleCreate}
              disabled={submitting}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-all hover:scale-105 disabled:opacity-50"
            >
              <PlusIcon className="w-4 h-4" />
              Tambah Unit
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
            <input
              type="text"
              placeholder="Cari unit berdasarkan nama atau layanan..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
            <div className="w-10 h-10 border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
            <p className="mt-3 text-gray-400">Memuat data unit...</p>
          </div>
        )}

        {/* Units Grid */}
        {!loading && (
          <>
            {filteredUnits.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
                <BuildingOfficeIcon className="w-16 h-16 text-gray-600" />
                <p className="mt-3 text-gray-400">Tidak ada unit</p>
                <p className="text-sm text-gray-500">Tambahkan unit baru menggunakan form di atas</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                  {paginatedUnits.map((unit) => {
                    const finalPrice = getFinalPrice(unit);
                    const discountPercent = unit.isDiscountActive && unit.discountType === "PERCENT" 
                      ? unit.discountValue 
                      : unit.isDiscountActive 
                        ? Math.round((unit.discountValue / unit.price) * 100)
                        : 0;
                    const statusBadge = getStatusBadge(unit.status);

                    return (
                      <div
                        key={unit.id}
                        className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden bg-black/40">
                          {unit.images?.[0] ? (
                            <img
                              src={`http://localhost:5000${unit.images[0].imageUrl}`}
                              alt={unit.name}
                              className="object-cover w-full h-full transition duration-500 group-hover:scale-110"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full">
                              <PhotoIcon className="w-12 h-12 text-gray-600" />
                              <span className="mt-2 text-xs text-gray-500">No Image</span>
                            </div>
                          )}
                          
                          {/* Status Badge */}
                          <div className={`absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg ${statusBadge.color}`}>
                            {statusBadge.icon}
                            <span className="text-xs font-medium">{statusBadge.text}</span>
                          </div>

                          {/* Discount Badge */}
                          {unit.isDiscountActive && (
                            <div className="absolute flex items-center gap-1 px-2 py-1 bg-red-500 rounded-lg shadow-lg top-3 right-3">
                              <FireIcon className="w-3 h-3 text-white" />
                              <span className="text-xs font-bold text-white">{discountPercent}% OFF</span>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                                {unit.name}
                              </h3>
                              <p className="text-xs text-gray-400 mt-0.5">
                                {unit.service?.name || "No Service"}
                              </p>
                            </div>
                            {unit.capacity && (
                              <div className="flex items-center gap-1 text-xs text-gray-400">
                                <UsersIcon className="w-3 h-3" />
                                <span>{unit.capacity}</span>
                              </div>
                            )}
                          </div>

                          {/* Description Preview */}
                          {unit.description && (
                            <p className="mt-2 text-sm text-gray-400 line-clamp-2">
                              {unit.description}
                            </p>
                          )}

                          {/* Price */}
                          <div className="mt-3">
                            {unit.isDiscountActive ? (
                              <div>
                                <p className="text-xs text-gray-400 line-through">
                                  Rp {unit.price?.toLocaleString()}
                                </p>
                                <p className="text-lg font-bold text-[#D4AF37]">
                                  Rp {Math.floor(finalPrice).toLocaleString()}
                                </p>
                              </div>
                            ) : (
                              <p className="text-lg font-bold text-[#D4AF37]">
                                Rp {unit.price?.toLocaleString()}
                              </p>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-3 mt-4 border-t border-white/10">
                            <button
                              onClick={() => handleToggleStatus(unit)}
                              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                                unit.status === "AVAILABLE"
                                  ? "bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30"
                                  : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30"
                              }`}
                            >
                              {unit.status === "AVAILABLE" ? "Set Maintenance" : "Aktifkan"}
                            </button>
                            <button
                              onClick={() => handleOpenEdit(unit)}
                              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30 transition-colors"
                            >
                              <PencilIcon className="w-3 h-3" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(unit.id)}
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
                      Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredUnits.length)} dari {filteredUnits.length} unit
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

      {/* Edit Modal */}
      {openEdit && editData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl overflow-hidden border shadow-2xl rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-white/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-lg font-semibold text-white">Edit Unit</h2>
              <button
                onClick={() => setOpenEdit(false)}
                className="p-1 text-gray-400 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Layanan</label>
                  <select
                    value={editData.serviceId}
                    onChange={(e) => setEditData({ ...editData, serviceId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Nama Unit</label>
                  <input
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Harga</label>
                  <input
                    type="number"
                    value={editData.price}
                    onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Kapasitas</label>
                  <input
                    type="number"
                    value={editData.capacity || ""}
                    onChange={(e) => setEditData({ ...editData, capacity: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              {/* DESKRIPSI UNIT - DI MODAL EDIT */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Deskripsi Unit</label>
                <textarea
                  value={editData.description || ""}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  placeholder="Deskripsi lengkap tentang unit ini..."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Tipe Diskon</label>
                  <select
                    value={editData.discountType}
                    onChange={(e) => setEditData({ ...editData, discountType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="">Tanpa Diskon</option>
                    <option value="PERCENT">Persen (%)</option>
                    <option value="FIXED">Nominal (Rp)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Nilai Diskon</label>
                  <input
                    type="number"
                    value={editData.discountValue || ""}
                    onChange={(e) => setEditData({ ...editData, discountValue: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    disabled={!editData.discountType}
                  />
                </div>
                
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editData.isDiscountActive}
                      onChange={(e) => setEditData({ ...editData, isDiscountActive: e.target.checked })}
                      className="w-4 h-4 rounded border-white/20 bg-black/40 text-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                    <span className="text-sm text-gray-300">Aktifkan Diskon</span>
                  </label>
                </div>
              </div>

              {/* Current Images */}
              {editData.images?.length > 0 && (
                <div>
                  <label className="block mb-2 text-xs text-gray-400">Gambar Saat Ini</label>
                  <div className="flex flex-wrap gap-2">
                    {editData.images.map((img) => (
                      <div key={img.id} className="relative group">
                        <img
                          src={`http://localhost:5000${img.imageUrl}`}
                          className="object-cover w-20 h-20 border rounded-lg border-white/10"
                          alt="Unit"
                        />
                        <button
                          onClick={() => handleDeleteImage(img.id)}
                          className="absolute -top-2 -right-2 p-0.5 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <XMarkIcon className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add New Images */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Tambah Gambar Baru</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    setNewImages(files);
                    const previews = files.map(file => URL.createObjectURL(file));
                    setImagePreviews(previews);
                  }}
                  className="text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#D4AF37]/20 file:text-[#D4AF37] hover:file:bg-[#D4AF37]/30 cursor-pointer"
                />
                {imagePreviews.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {imagePreviews.map((preview, idx) => (
                      <img
                        key={idx}
                        src={preview}
                        className="object-cover w-20 h-20 border rounded-lg border-white/10"
                        alt="Preview"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-black/20">
              <button
                onClick={() => setOpenEdit(false)}
                className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
              >
                Batal
              </button>
              <button
                onClick={handleUpdate}
                disabled={submitting}
                className="px-4 py-2 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-colors disabled:opacity-50"
              >
                {submitting ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}