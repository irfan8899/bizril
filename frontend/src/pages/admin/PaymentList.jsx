import { useEffect, useState, useCallback } from "react";
import api from "../../services/api";
import {
  CreditCardIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowPathIcon,
  CalendarIcon,
  EyeIcon,
  DocumentArrowDownIcon,
  FunnelIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function PaymentList() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilters, setShowFilters] = useState(false);

  const fetchPayments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/payments");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  // Filter payments
  const filteredPayments = payments.filter((p) => {
    const booking = p.booking || {};
    const unit = booking.unit || {};
    
    const matchesSearch = 
      (booking.bookingCode || "").toLowerCase().includes(search.toLowerCase()) ||
      (booking.namaPemesan || "").toLowerCase().includes(search.toLowerCase()) ||
      (unit.name || "").toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === "ALL" || booking.status === statusFilter || p.status === statusFilter;
    const matchesType = typeFilter === "ALL" || p.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPayments = filteredPayments.slice(startIndex, startIndex + itemsPerPage);

  const handleRefresh = () => {
    fetchPayments();
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setTypeFilter("ALL");
    setCurrentPage(1);
  };

  const activeFiltersCount = [search, statusFilter !== "ALL", typeFilter !== "ALL"].filter(Boolean).length;

  // Stats
  const totalAmount = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const successCount = payments.filter(p => p.status === "SUCCESS").length;
  const pendingCount = payments.filter(p => p.status === "PENDING").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Monitoring Pembayaran</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Semua transaksi otomatis dari Midtrans</p>
          </div>
          
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Transaksi</p>
                <p className="text-2xl font-bold text-white">{payments.length}</p>
              </div>
              <div className="p-2 rounded-xl bg-blue-500/20">
                <CreditCardIcon className="w-5 h-5 text-blue-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Pendapatan</p>
                <p className="text-2xl font-bold text-[#D4AF37]">Rp {totalAmount.toLocaleString()}</p>
              </div>
              <div className="p-2 rounded-xl bg-green-500/20">
                <CreditCardIcon className="w-5 h-5 text-green-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Sukses</p>
                <p className="text-2xl font-bold text-green-400">{successCount}</p>
              </div>
              <div className="p-2 rounded-xl bg-emerald-500/20">
                <CreditCardIcon className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-yellow-400">{pendingCount}</p>
              </div>
              <div className="p-2 rounded-xl bg-yellow-500/20">
                <CreditCardIcon className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-6">
          <div className="p-4 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <MagnifyingGlassIcon className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Cari kode booking, nama, atau unit..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white hover:bg-white/10 transition-colors md:w-auto"
              >
                <FunnelIcon className="w-4 h-4" />
                Filter
                {activeFiltersCount > 0 && (
                  <span className="px-1.5 py-0.5 text-xs bg-[#D4AF37] text-black rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-gray-400 transition-colors rounded-xl hover:text-white"
                >
                  <XMarkIcon className="w-4 h-4" />
                  Reset
                </button>
              )}
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="pt-4 mt-4 border-t border-white/10">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Status Filter */}
                  <div>
                    <label className="block mb-2 text-xs text-gray-400">Status</label>
                    <div className="flex flex-wrap gap-2">
                      {["ALL", "SUCCESS", "PENDING", "FAILED", "CONFIRMED", "CANCELLED"].map((status) => (
                        <button
                          key={status}
                          onClick={() => setStatusFilter(status)}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                            statusFilter === status
                              ? "bg-[#D4AF37] text-black"
                              : "bg-white/5 text-gray-400 hover:bg-white/10"
                          }`}
                        >
                          {status === "ALL" ? "Semua" : status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Type Filter */}
                  <div>
                    <label className="block mb-2 text-xs text-gray-400">Tipe Pembayaran</label>
                    <div className="flex flex-wrap gap-2">
                      {["ALL", "DP", "FULL"].map((type) => (
                        <button
                          key={type}
                          onClick={() => setTypeFilter(type)}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                            typeFilter === type
                              ? "bg-[#D4AF37] text-black"
                              : "bg-white/5 text-gray-400 hover:bg-white/10"
                          }`}
                        >
                          {type === "ALL" ? "Semua" : type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 className="font-semibold text-white">Daftar Pembayaran</h2>
            <span className="text-xs text-gray-400">{filteredPayments.length} data</span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-10 h-10 border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
              <p className="mt-3 text-gray-400">Memuat data...</p>
            </div>
          ) : filteredPayments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <CreditCardIcon className="w-16 h-16 text-gray-600" />
              <p className="mt-3 text-gray-400">Tidak ada pembayaran</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 text-sm text-[#D4AF37] rounded-lg hover:bg-white/5 transition-colors"
              >
                Hapus Filter
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-white/10 bg-white/5">
                    <tr>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Kode Booking</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Nama</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Unit</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Tipe</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Jumlah</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Status</th>
                      <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {paginatedPayments.map((payment) => {
                      const booking = payment.booking || {};
                      const unit = booking.unit || {};
                      return (
                        <tr key={payment.id} className="transition-colors hover:bg-white/5">
                          <td className="px-6 py-4 font-mono font-semibold text-white">
                            {booking.bookingCode || "-"}
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {booking.namaPemesan || "-"}
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {unit.name || "-"}
                          </td>
                          <td className="px-6 py-4">
                            <TypeBadge type={payment.type} />
                          </td>
                          <td className="px-6 py-4 font-semibold text-[#D4AF37]">
                            Rp {(payment.amount || 0).toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-2">
                              <StatusBadge status={booking.status} />
                              <StatusBadge status={payment.status} />
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button className="p-1 text-gray-400 hover:text-[#D4AF37] transition-colors">
                              <EyeIcon className="w-4 h-4" />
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
                    Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredPayments.length)} dari {filteredPayments.length} data
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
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
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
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
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status }) {
  const statusMap = {
    // Booking Status
    PENDING_PAYMENT: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", label: "Pending Payment" },
    PARTIAL_PAID: { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", label: "Partial Paid" },
    PAID: { color: "bg-orange-500/20 text-orange-400 border-orange-500/30", label: "Paid" },
    CONFIRMED: { color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", label: "Confirmed" },
    CANCELLED: { color: "bg-red-500/20 text-red-400 border-red-500/30", label: "Cancelled" },
    // Payment Status
    PENDING: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", label: "Pending" },
    SUCCESS: { color: "bg-green-500/20 text-green-400 border-green-500/30", label: "Success" },
    FAILED: { color: "bg-red-500/20 text-red-400 border-red-500/30", label: "Failed" },
  };

  const config = statusMap[status] || { color: "bg-gray-500/20 text-gray-400 border-gray-500/30", label: status || "-" };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg border ${config.color}`}>
      {config.label}
    </span>
  );
}

// Type Badge Component
function TypeBadge({ type }) {
  const typeMap = {
    DP: { color: "bg-purple-500/20 text-purple-400 border-purple-500/30", label: "DP" },
    FULL: { color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30", label: "Full Payment" },
  };

  const config = typeMap[type] || { color: "bg-gray-500/20 text-gray-400 border-gray-500/30", label: type || "-" };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-lg border ${config.color}`}>
      {config.label}
    </span>
  );
}