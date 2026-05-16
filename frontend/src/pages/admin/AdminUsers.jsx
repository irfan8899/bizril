import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  TrashIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  EnvelopeIcon,
  KeyIcon,
  CalendarIcon,
  ArrowPathIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function AdminUsers() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "ADMIN_OPS"
  });
  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const loadAdmins = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin");
      setAdmins(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const submit = async () => {
    if (!form.email || !form.password) {
      alert("Email & password wajib diisi");
      return;
    }
    
    try {
      setSubmitting(true);
      await api.post("/admin", form);
      setForm({ email: "", password: "", role: "ADMIN_OPS" });
      loadAdmins();
    } catch (err) {
      alert("Gagal menambah admin");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/${id}`);
      setShowDeleteConfirm(null);
      loadAdmins();
    } catch (err) {
      alert("Gagal menghapus admin");
    }
  };

  // Filter admins
  const filteredAdmins = admins.filter(a =>
    a.email.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredAdmins.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAdmins = filteredAdmins.slice(startIndex, startIndex + itemsPerPage);

  const roleConfig = {
    SUPER_ADMIN: { label: "Super Admin", color: "from-red-500 to-pink-500", bgColor: "bg-red-500/20", textColor: "text-red-400" },
    ADMIN_OPS: { label: "Admin Ops", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500/20", textColor: "text-blue-400" }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Manajemen Admin</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Kelola akun administrator sistem</p>
          </div>
          
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button
              onClick={loadAdmins}
              disabled={loading}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Add Admin Form */}
        <div className="p-6 mb-8 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-[#D4AF37]/20">
              <PlusIcon className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <h2 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Tambah Admin Baru</h2>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Email</label>
              <div className="relative">
                <EnvelopeIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Password</label>
              <div className="relative">
                <KeyIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1.5 text-xs text-gray-400">Role</label>
              <select
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="ADMIN_OPS">Admin Operasional</option>
                <option value="SUPER_ADMIN">Super Admin</option>
              </select>
            </div>
          </div>

          <button
            onClick={submit}
            disabled={submitting}
            className="flex items-center gap-2 px-5 py-2.5 mt-4 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-all hover:scale-105 disabled:opacity-50"
          >
            <PlusIcon className="w-4 h-4" />
            {submitting ? "Menyimpan..." : "Tambah Admin"}
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
            <input
              type="text"
              placeholder="Cari admin berdasarkan email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <UserGroupIcon className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-semibold text-white">Daftar Admin</h2>
              <span className="text-xs text-gray-400">{filteredAdmins.length} data</span>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-10 h-10 border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
              <p className="mt-3 text-gray-400">Memuat data...</p>
            </div>
          ) : filteredAdmins.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <UserGroupIcon className="w-16 h-16 text-gray-600" />
              <p className="mt-3 text-gray-400">Tidak ada admin</p>
              <p className="text-sm text-gray-500">Tambahkan admin menggunakan form di atas</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-white/10 bg-white/5">
                    <tr>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Email</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Role</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Dibuat</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {paginatedAdmins.map((admin) => {
                      const role = roleConfig[admin.role] || roleConfig.ADMIN_OPS;
                      return (
                        <tr key={admin.id} className="transition-colors hover:bg-white/5">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 rounded-lg bg-white/5">
                                <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                              </div>
                              <span className="font-medium text-white">{admin.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg ${role.bgColor} border border-white/10`}>
                              <ShieldCheckIcon className="w-3 h-3" />
                              {role.label}
                            </span>
                           </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1.5">
                              <CalendarIcon className="w-3.5 h-3.5 text-gray-500" />
                              <span className="text-gray-400">
                                {new Date(admin.createdAt).toLocaleDateString("id-ID")}
                              </span>
                            </div>
                           </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setShowDeleteConfirm(admin)}
                              className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                           </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
                  <p className="text-sm text-gray-400">
                    Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredAdmins.length)} dari {filteredAdmins.length} admin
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
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md overflow-hidden border shadow-2xl rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-white/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-lg font-semibold text-white">Konfirmasi Hapus</h2>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="p-1 text-gray-400 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full bg-red-500/20">
                  <TrashIcon className="w-8 h-8 text-red-400" />
                </div>
              </div>
              <p className="text-center text-white">
                Apakah Anda yakin ingin menghapus admin?
              </p>
              <p className="mt-1 text-sm text-center text-gray-400">
                {showDeleteConfirm.email}
              </p>
              <p className="mt-2 text-xs text-center text-yellow-500">
                Tindakan ini tidak dapat dibatalkan!
              </p>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-black/20">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm.id)}
                className="px-4 py-2 text-sm font-medium text-white transition-colors bg-red-500 rounded-xl hover:bg-red-600"
              >
                Hapus Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}