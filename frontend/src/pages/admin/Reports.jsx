import { useEffect, useState, useCallback } from "react";
import api from "../../services/api";
import {
  DocumentChartBarIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  CreditCardIcon,
  ArrowPathIcon,
  DocumentArrowDownIcon,
  FunnelIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [services, setServices] = useState([]);
  const [units, setUnits] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Load master data
  useEffect(() => {
    const loadMaster = async () => {
      try {
        const res = await api.get("/units");
        setUnits(res.data);

        const uniqueServices = [
          ...new Map(
            res.data.map(u => [u.service?.id, u.service])
          ).values()
        ].filter(s => s);

        setServices(uniqueServices);
      } catch (err) {
        console.error(err);
      }
    };
    loadMaster();
  }, []);

  // Load report
  const loadReport = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/transactions", {
        params: {
          startDate,
          endDate,
          serviceId: selectedService,
          unitId: selectedUnit
        }
      });
      setData(res.data);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate, selectedService, selectedUnit]);

  // Download Excel
  const downloadExcel = async () => {
    try {
      const res = await api.get("/reports/export/excel", {
        params: {
          startDate,
          endDate,
          serviceId: selectedService,
          unitId: selectedUnit
        },
        responseType: "blob"
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `laporan-transaksi_${new Date().toISOString().split('T')[0]}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Gagal download excel");
    }
  };

  const clearFilters = () => {
    setStartDate("");
    setEndDate("");
    setSelectedService("");
    setSelectedUnit("");
  };

  const activeFiltersCount = [startDate, endDate, selectedService, selectedUnit].filter(Boolean).length;

  // Pagination
  const payments = data?.payments || [];
  const totalPages = Math.ceil(payments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPayments = payments.slice(startIndex, startIndex + itemsPerPage);

  // Stats summary
  const summary = data?.summary || { totalPayment: 0, totalDP: 0, totalFULL: 0, totalRevenue: 0 };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Laporan Transaksi</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            <p className="text-gray-400">Monitoring & analisis pembayaran lengkap</p>
          </div>
          
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10"
            >
              <FunnelIcon className="w-4 h-4" />
              Filter
              {activeFiltersCount > 0 && (
                <span className="px-1.5 py-0.5 text-xs bg-[#D4AF37] text-black rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            <button
              onClick={loadReport}
              disabled={loading}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Filter Section */}
        {showFilters && (
          <div className="p-5 mb-6 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {/* Start Date */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Dari Tanggal</label>
                <div className="relative">
                  <CalendarIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              {/* End Date */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Sampai Tanggal</label>
                <div className="relative">
                  <CalendarIcon className="absolute w-4 h-4 text-gray-500 -translate-y-1/2 left-3 top-1/2" />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Layanan</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                >
                  <option value="">Semua Layanan</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* Unit */}
              <div>
                <label className="block mb-1.5 text-xs text-gray-400">Unit</label>
                <select
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                >
                  <option value="">Semua Unit</option>
                  {units
                    .filter(u => !selectedService || u.serviceId === Number(selectedService))
                    .map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                </select>
              </div>

              {/* Buttons */}
              <div className="flex items-end gap-2">
                <button
                  onClick={loadReport}
                  disabled={loading}
                  className="flex-1 py-2.5 text-sm font-medium text-black rounded-xl bg-[#D4AF37] hover:bg-[#C59B27] transition-colors disabled:opacity-50"
                >
                  {loading ? "Memuat..." : "Terapkan Filter"}
                </button>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Transaksi</p>
                <p className="text-2xl font-bold text-white">{summary.totalPayment || 0}</p>
              </div>
              <div className="p-2 rounded-xl bg-blue-500/20">
                <DocumentChartBarIcon className="w-5 h-5 text-blue-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total DP</p>
                <p className="text-2xl font-bold text-purple-400">Rp {summary.totalDP?.toLocaleString() || 0}</p>
              </div>
              <div className="p-2 rounded-xl bg-purple-500/20">
                <CreditCardIcon className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total FULL</p>
                <p className="text-2xl font-bold text-indigo-400">Rp {summary.totalFULL?.toLocaleString() || 0}</p>
              </div>
              <div className="p-2 rounded-xl bg-indigo-500/20">
                <CreditCardIcon className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </div>
          
          <div className="p-5 border rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Revenue</p>
                <p className="text-2xl font-bold text-green-400">Rp {summary.totalRevenue?.toLocaleString() || 0}</p>
              </div>
              <div className="p-2 rounded-xl bg-green-500/20">
                <CreditCardIcon className="w-5 h-5 text-green-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
            <div className="w-10 h-10 border-2 border-gray-200 rounded-full animate-spin border-t-[#D4AF37]"></div>
            <p className="mt-3 text-gray-400">Memuat data laporan...</p>
          </div>
        )}

        {/* Data Table */}
        {!loading && data && (
          <div className="overflow-hidden border rounded-2xl bg-white/5 backdrop-blur-sm border-white/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold text-white">Detail Transaksi</h2>
                <span className="text-xs text-gray-400">{payments.length} data</span>
              </div>
              {payments.length > 0 && (
                <button
                  onClick={downloadExcel}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-400 transition-colors border rounded-xl bg-green-500/20 border-green-500/30 hover:bg-green-500/30"
                >
                  <DocumentArrowDownIcon className="w-4 h-4" />
                  Export Excel
                </button>
              )}
            </div>

            {payments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <DocumentChartBarIcon className="w-16 h-16 text-gray-600" />
                <p className="mt-3 text-gray-400">Belum ada data transaksi</p>
                <p className="text-sm text-gray-500">Terapkan filter untuk menampilkan data</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-white/10 bg-white/5">
                      <tr>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Kode Booking</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Nama</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Layanan</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Unit</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Tipe</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Jumlah</th>
                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-400 uppercase">Tanggal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {paginatedPayments.map((payment) => (
                        <tr key={payment.id} className="transition-colors hover:bg-white/5">
                          <td className="px-6 py-4 font-mono font-semibold text-white">
                            {payment.booking?.bookingCode || "-"}
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {payment.booking?.namaPemesan || "-"}
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {payment.booking?.unit?.service?.name || "-"}
                          </td>
                          <td className="px-6 py-4 text-gray-300">
                            {payment.booking?.unit?.name || "-"}
                          </td>
                          <td className="px-6 py-4">
                            <TypeBadge type={payment.type} />
                          </td>
                          <td className="px-6 py-4 font-semibold text-[#D4AF37]">
                            Rp {payment.amount?.toLocaleString() || 0}
                          </td>
                          <td className="px-6 py-4 text-gray-400">
                            {new Date(payment.createdAt).toLocaleDateString("id-ID")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
                    <p className="text-sm text-gray-400">
                      Menampilkan {startIndex + 1} - {Math.min(startIndex + itemsPerPage, payments.length)} dari {payments.length} data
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
        )}
      </div>
    </div>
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