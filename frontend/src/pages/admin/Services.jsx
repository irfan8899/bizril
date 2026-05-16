import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  PhotoIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);

  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [newService, setNewService] = useState({
    name: "",
    category: "",
    rentType: "DAILY"
  });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus layanan ini?")) return;
    try {
      await api.delete(`/services/${id}`);
      load();
    } catch (err) {
      alert("Gagal menghapus");
    }
  };

  const openModal = (s) => {
    setEditData({ ...s });
    setNewImage(null);
    setImagePreview(null);
    setOpenEdit(true);
  };

  const handleUpdate = async () => {
    try {
      setSubmitting(true);
      await api.put(`/services/${editData.id}`, editData);

      if (newImage) {
        const formData = new FormData();
        formData.append("image", newImage);
        await api.post(`/services/${editData.id}/image`, formData);
      }

      setOpenEdit(false);
      load();
    } catch (err) {
      alert("Update gagal");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddService = async () => {
    if (!newService.name.trim()) {
      alert("Nama layanan wajib diisi");
      return;
    }
    try {
      setSubmitting(true);
      await api.post("/services", newService);
      setNewService({ name: "", category: "", rentType: "DAILY" });
      load();
    } catch (err) {
      alert("Gagal menambah layanan");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleStatus = async (service) => {
    try {
      await api.put(`/services/${service.id}`, {
        ...service,
        isActive: !service.isActive
      });
      load();
    } catch (err) {
      alert("Gagal mengubah status");
    }
  };

  // Filter services
  const filteredServices = services.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category?.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedServices = filteredServices.slice(startIndex, startIndex + itemsPerPage);

  const rentTypeLabels = {
    DAILY: "Daily",
    HOURLY: "Hourly",
    MONTHLY: "Monthly",
    YEARLY: "Yearly"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Manajemen Layanan</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Kelola layanan yang tersedia untuk pelanggan</p>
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

        {/* Add Service Form */}
        <div className="p-6 mb-8 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
          <h2 className="mb-4 text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Tambah Layanan Baru</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Nama Layanan</label>
              <input
                placeholder="Contoh: Gedung Serbaguna"
                value={newService.name}
                onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Kategori</label>
              <input
                placeholder="Contoh: Wedding, Corporate"
                value={newService.category}
                onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Tipe Sewa</label>
              <select
                value={newService.rentType}
                onChange={(e) => setNewService({ ...newService, rentType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="DAILY">Daily (Harian)</option>
                <option value="HOURLY">Hourly (Per Jam)</option>
                <option value="MONTHLY">Monthly (Bulanan)</option>
                <option value="YEARLY">Yearly (Tahunan)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleAddService}
            disabled={submitting}
            className="flex items-center gap-2 px-5 py-2.5 mt-4 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-all hover:scale-105 disabled:opacity-50"
          >
            <PlusIcon className="w-4 h-4" />
            Tambah Layanan
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
            <input
              type="text"
              placeholder="Cari layanan..."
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
            <p className="mt-3 text-gray-400">Memuat data layanan...</p>
          </div>
        )}

        {/* Services Grid */}
        {!loading && (
          <>
            {filteredServices.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
                <PhotoIcon className="w-16 h-16 text-gray-600" />
                <p className="mt-3 text-gray-400">Tidak ada layanan</p>
                <p className="text-sm text-gray-500">Tambahkan layanan baru menggunakan form di atas</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {paginatedServices.map((service) => (
                    <div
                      key={service.id}
                      className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      {/* Image */}
                      <div className="relative h-40 overflow-hidden bg-black/40">
                        {service.image ? (
                          <img
                            src={`http://localhost:5000${service.image}`}
                            alt={service.name}
                            className="object-cover w-full h-full transition duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full">
                            <PhotoIcon className="w-10 h-10 text-gray-600" />
                            <span className="mt-2 text-xs text-gray-500">No Image</span>
                          </div>
                        )}
                        
                        {/* Status Badge */}
                        <div className="absolute top-3 right-3">
                          <button
                            onClick={() => toggleStatus(service)}
                            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-lg transition-colors ${
                              service.isActive
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-red-500/20 text-red-400 border border-red-500/30"
                            }`}
                          >
                            {service.isActive ? (
                              <CheckCircleIcon className="w-3 h-3" />
                            ) : (
                              <XCircleIcon className="w-3 h-3" />
                            )}
                            {service.isActive ? "Active" : "Inactive"}
                          </button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <h3 className="font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                          {service.name}
                        </h3>
                        
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">{service.category || "Uncategorized"}</span>
                          <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                          <span className="text-xs text-[#D4AF37]">{rentTypeLabels[service.rentType] || service.rentType}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 pt-3 mt-4 border-t border-white/10">
                          <button
                            onClick={() => openModal(service)}
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30 transition-colors"
                          >
                            <PencilIcon className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(service.id)}
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-colors"
                          >
                            <TrashIcon className="w-3 h-3" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6">
                    <p className="text-sm text-gray-400">
                      Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredServices.length)} dari {filteredServices.length} layanan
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md overflow-hidden border shadow-2xl rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-white/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-lg font-semibold text-white">Edit Layanan</h2>
              <button
                onClick={() => setOpenEdit(false)}
                className="p-1 text-gray-400 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Nama Layanan</label>
                <input
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Kategori</label>
                <input
                  value={editData.category || ""}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Tipe Sewa</label>
                <select
                  value={editData.rentType}
                  onChange={(e) => setEditData({ ...editData, rentType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                >
                  <option value="DAILY">Daily (Harian)</option>
                  <option value="HOURLY">Hourly (Per Jam)</option>
                  <option value="MONTHLY">Monthly (Bulanan)</option>
                  <option value="YEARLY">Yearly (Tahunan)</option>
                </select>
              </div>

              {editData.image && (
                <div>
                  <label className="block mb-1.5 text-xs text-gray-400">Gambar Saat Ini</label>
                  <img
                    src={`http://localhost:5000${editData.image}`}
                    className="object-cover w-32 h-20 border rounded-lg border-white/10"
                    alt="Current"
                  />
                </div>
              )}

              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Ganti Gambar</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setNewImage(file);
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setImagePreview(reader.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#D4AF37]/20 file:text-[#D4AF37] hover:file:bg-[#D4AF37]/30 cursor-pointer"
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    className="object-cover w-32 h-20 mt-2 border rounded-lg border-white/10"
                    alt="Preview"
                  />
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