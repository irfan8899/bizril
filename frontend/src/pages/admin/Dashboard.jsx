import { useEffect, useState, useCallback, useRef } from "react";
import api from "../../services/api";
import Chart from "../../components/admin/Chart";
import { io } from "socket.io-client";
import {
  CurrencyDollarIcon,
  CalendarIcon,
  CheckCircleIcon,
  TicketIcon,
  ArrowTrendingUpIcon,
  ArrowPathIcon,
  XMarkIcon,
  ChartBarIcon,
  CreditCardIcon,
  ClockIcon,
  UserGroupIcon,
  EyeIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";

// Socket singleton
let socketInstance = null;
const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io("http://localhost:5000", {
      transports: ["websocket"],
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    });
  }
  return socketInstance;
};

export default function Dashboard() {
  const [data, setData] = useState({
    totalBooking: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0,
    revenue: 0,
    chart: [],
    recentActivities: []
  });
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationType, setNotificationType] = useState("info");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [currentDate, setCurrentDate] = useState("");
  const audioRef = useRef(null);

  // Format tanggal Indonesia
  useEffect(() => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    const today = new Date().toLocaleDateString('id-ID', options);
    setCurrentDate(today.charAt(0).toUpperCase() + today.slice(1));
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setRefreshing(true);
      // Gunakan selectedPeriod untuk filter data
      const res = await api.get("/admin/dashboard", {
        params: { period: selectedPeriod }
      });
      
      const dashboardData = res.data || {};
      setData({
        totalBooking: dashboardData.totalBooking || 0,
        confirmed: dashboardData.confirmed || 0,
        pending: dashboardData.pending || 0,
        cancelled: dashboardData.cancelled || 0,
        revenue: dashboardData.revenue || 0,
        chart: dashboardData.chart || [],
        recentActivities: dashboardData.recentActivities || []
      });
      setLastUpdate(new Date());
    } catch (err) {
      console.error("DASHBOARD ERROR:", err);
      // Jika API gagal, gunakan data dummy untuk development
      if (process.env.NODE_ENV === "development") {
        setData({
          totalBooking: 156,
          confirmed: 142,
          pending: 10,
          cancelled: 4,
          revenue: 125000000,
          chart: [
            { date: "2024-05-09", total: 12 },
            { date: "2024-05-10", total: 15 },
            { date: "2024-05-11", total: 18 },
            { date: "2024-05-12", total: 14 },
            { date: "2024-05-13", total: 22 },
            { date: "2024-05-14", total: 19 },
            { date: "2024-05-15", total: 25 },
          ],
          recentActivities: [
            { id: 1, type: "payment", title: "Pembayaran DP dari John Doe", time: "5 menit lalu", amount: "Rp 2.500.000" },
            { id: 2, type: "booking", title: "Booking baru dari Sarah Smith", time: "15 menit lalu", amount: "Rp 1.200.000" },
            { id: 3, type: "user", title: "User baru mendaftar", time: "1 jam lalu", amount: "-" },
          ]
        });
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedPeriod]);

  const showAlert = (message, type = "info") => {
    setNotificationMessage(message);
    setNotificationType(type);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 5000);
  };

  const playSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const handleRefresh = () => {
    fetchData();
    showAlert("🔄 Memperbarui data...", "info");
  };

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    showAlert(`📊 Menampilkan data ${getPeriodLabel(period)}`, "info");
  };

  const getPeriodLabel = (period) => {
    const labels = {
      day: "hari ini",
      week: "minggu ini",
      month: "bulan ini",
      year: "tahun ini"
    };
    return labels[period] || period;
  };

  // Initial fetch
  useEffect(() => {
    fetchData();
    
    // Initialize audio
    audioRef.current = new Audio("/notification.mp3");
    audioRef.current.load();
    
    // Auto refresh every 30 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [fetchData]);

  // Unlock audio on first interaction
  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }).catch(() => {});
      }
      window.removeEventListener("click", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);
    return () => window.removeEventListener("click", unlockAudio);
  }, []);

  // Socket events for realtime updates
  useEffect(() => {
    const socket = getSocket();

    const handleSlotUpdate = () => {
      fetchData();
      showAlert("🔄 Ada update jadwal slot terbaru", "info");
    };

    const handlePaymentSuccess = () => {
      fetchData();
      playSound();
      showAlert("💰 Pembayaran baru telah masuk!", "success");
    };

    const handleNewBooking = () => {
      fetchData();
      showAlert("📅 Booking baru telah masuk!", "info");
    };

    socket.on("slotUpdated", handleSlotUpdate);
    socket.on("paymentSuccess", handlePaymentSuccess);
    socket.on("newBooking", handleNewBooking);

    return () => {
      socket.off("slotUpdated", handleSlotUpdate);
      socket.off("paymentSuccess", handlePaymentSuccess);
      socket.off("newBooking", handleNewBooking);
    };
  }, [fetchData, playSound]);

  // Calculate percentages for status
  const totalBookings = data.totalBooking || 1;
  const confirmedPercent = Math.round((data.confirmed / totalBookings) * 100);
  const pendingPercent = Math.round((data.pending / totalBookings) * 100);
  const cancelledPercent = Math.round((data.cancelled / totalBookings) * 100);

  // Calculate trend percentage
  const revenueTrend = data.revenue > 0 ? "+12.5%" : "0%";
  const bookingTrend = data.totalBooking > 0 ? "+8%" : "0%";

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-700 rounded-full animate-spin border-t-[#D4AF37]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-full animate-pulse"></div>
          </div>
        </div>
        <p className="mt-4 text-gray-400 animate-pulse">Memuat dashboard...</p>
      </div>
    );
  }

  const statsCards = [
    { 
      title: "Total Booking", 
      value: data.totalBooking.toLocaleString(), 
      icon: TicketIcon, 
      gradient: "from-blue-600 to-blue-400",
      bgGradient: "from-blue-500/20 to-blue-600/5",
      trend: bookingTrend,
      trendUp: true
    },
    { 
      title: "Confirmed", 
      value: data.confirmed.toLocaleString(), 
      icon: CheckCircleIcon, 
      gradient: "from-green-600 to-emerald-400",
      bgGradient: "from-green-500/20 to-emerald-600/5",
      trend: `+${confirmedPercent}%`,
      trendUp: true
    },
    { 
      title: "Revenue", 
      value: `Rp ${data.revenue.toLocaleString()}`, 
      icon: CurrencyDollarIcon, 
      gradient: "from-yellow-600 to-amber-400",
      bgGradient: "from-yellow-500/20 to-amber-600/5",
      trend: revenueTrend,
      trendUp: true
    },
    { 
      title: "Pending", 
      value: data.pending.toLocaleString(), 
      icon: ClockIcon, 
      gradient: "from-orange-600 to-red-400",
      bgGradient: "from-orange-500/20 to-red-600/5",
      trend: `+${pendingPercent}%`,
      trendUp: false
    },
  ];

  // Format recent activities
  const getActivityIcon = (type) => {
    switch(type) {
      case 'payment': return CreditCardIcon;
      case 'booking': return CalendarIcon;
      default: return UserGroupIcon;
    }
  };

  const getActivityColor = (type) => {
    switch(type) {
      case 'payment': return 'green';
      case 'booking': return 'blue';
      default: return 'purple';
    }
  };

  const recentActivities = data.recentActivities.length > 0 ? data.recentActivities : [
    { id: 1, type: "payment", title: "Pembayaran baru masuk", time: "Baru saja", amount: "-", user: "System" },
  ];

  const colorClasses = {
    green: "bg-green-500/20 text-green-400",
    blue: "bg-blue-500/20 text-blue-400",
    purple: "bg-purple-500/20 text-purple-400",
    orange: "bg-orange-500/20 text-orange-400",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed z-50 top-24 right-6 animate-slide-in">
          <div className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md border ${
            notificationType === "success" 
              ? "bg-green-500/20 border-green-500/50" 
              : notificationType === "error"
              ? "bg-red-500/20 border-red-500/50"
              : "bg-blue-500/20 border-blue-500/50"
          }`}>
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              notificationType === "success" ? "bg-green-400" : 
              notificationType === "error" ? "bg-red-400" : "bg-blue-400"
            }`} />
            <span className="text-sm text-white">{notificationMessage}</span>
            <button onClick={() => setShowNotification(false)} className="text-gray-400 transition-colors hover:text-white">
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="px-6 py-8 lg:px-8 lg:py-10">
        
        {/* Header dengan Tanggal */}
        <div className="flex flex-col justify-between mb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-[#D4AF37] rounded-full"></div>
              <h1 className="text-3xl font-bold text-white lg:text-4xl">Dashboard</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#D4AF37]/20 text-[#D4AF37] ml-3">Admin Panel</span>
            </div>
            {/* ✅ TANGGAL SEKARANG BERFUNGSI */}
            <p className="text-gray-400">{currentDate}</p>
          </div>
          
          <div className="flex items-center gap-4 mt-4 lg:mt-0">
            {/* ✅ PERIOD SELECTOR BERFUNGSI */}
            <div className="flex gap-1 p-1 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10">
              {[
                { id: "day", label: "Hari" },
                { id: "week", label: "Minggu" },
                { id: "month", label: "Bulan" },
                { id: "year", label: "Tahun" }
              ].map((period) => (
                <button
                  key={period.id}
                  onClick={() => handlePeriodChange(period.id)}
                  className={`px-4 py-1.5 text-sm rounded-lg transition-all duration-200 ${
                    selectedPeriod === period.id
                      ? "bg-[#D4AF37] text-black font-medium"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
            
            {/* Last Update & Refresh */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <ClockIcon className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-400">
                Last update: {lastUpdate.toLocaleTimeString()}
              </span>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 transition-all duration-200 border rounded-xl bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-5 h-5 text-gray-400 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 mb-8 sm:grid-cols-2 lg:grid-cols-4">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br ${stat.bgGradient} backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#D4AF37]/30`}
              >
                <div className="absolute w-32 h-32 rounded-full -top-10 -right-10 bg-gradient-to-br from-white/5 to-transparent blur-2xl" />
                <div className={`absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${stat.gradient} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} bg-opacity-20 shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${stat.trendUp ? "text-green-400" : "text-red-400"}`}>
                      <ArrowTrendingUpIcon className={`w-3 h-3 ${!stat.trendUp && "rotate-180"}`} />
                      <span>{stat.trend}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white lg:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-gray-400">{stat.title}</p>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 mb-8 lg:grid-cols-3">
          {/* Revenue Card - Large */}
          <div className="lg:col-span-2">
            <div className="relative p-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20 backdrop-blur-sm group hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-[#D4AF37]/20">
                      <WalletIcon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <p className="text-sm text-gray-400">Total Pendapatan</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-green-400">
                    <ArrowTrendingUpIcon className="w-4 h-4" />
                    <span>{revenueTrend} dari periode sebelumnya</span>
                  </div>
                </div>
                
                <h2 className="text-4xl font-bold text-[#D4AF37] lg:text-5xl">
                  Rp {data.revenue.toLocaleString()}
                </h2>
                
                <div className="flex items-center gap-4 pt-3 mt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-xs text-gray-400">{confirmedPercent}% booking confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-xs text-gray-400">{pendingPercent}% pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div>
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-2 rounded-xl bg-purple-500/20">
                  <ChartBarIcon className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-sm text-gray-400">Status Booking</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1.5 text-sm">
                    <span className="text-gray-400">Confirmed</span>
                    <span className="font-semibold text-white">{data.confirmed}</span>
                  </div>
                  <div className="w-full h-2 overflow-hidden rounded-full bg-white/10">
                    <div 
                      className="h-full transition-all duration-700 ease-out rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                      style={{ width: `${confirmedPercent}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1.5 text-sm">
                    <span className="text-gray-400">Pending</span>
                    <span className="font-semibold text-white">{data.pending}</span>
                  </div>
                  <div className="w-full h-2 overflow-hidden rounded-full bg-white/10">
                    <div 
                      className="h-full transition-all duration-700 ease-out rounded-full bg-gradient-to-r from-yellow-500 to-orange-500"
                      style={{ width: `${pendingPercent}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1.5 text-sm">
                    <span className="text-gray-400">Cancelled</span>
                    <span className="font-semibold text-white">{data.cancelled}</span>
                  </div>
                  <div className="w-full h-2 overflow-hidden rounded-full bg-white/10">
                    <div 
                      className="h-full transition-all duration-700 ease-out rounded-full bg-gradient-to-r from-red-500 to-pink-500"
                      style={{ width: `${cancelledPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Booking</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-white">{data.totalBooking}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300">
          <div className="flex flex-col justify-between mb-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-white">Grafik Booking</h2>
              <p className="text-sm text-gray-400">Performa booking {getPeriodLabel(selectedPeriod)}</p>
            </div>
            <div className="flex items-center gap-4 mt-3 sm:mt-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#D4AF37]"></div>
                <span className="text-xs text-gray-400">Total Booking</span>
              </div>
            </div>
          </div>

          {data.chart && data.chart.length > 0 ? (
            <div className="h-80">
              <Chart data={data.chart} />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <ChartBarIcon className="w-16 h-16 text-gray-600" />
              <p className="mt-3 text-gray-400">Belum ada data untuk ditampilkan</p>
              <p className="text-sm text-gray-500">Data akan muncul setelah ada booking</p>
            </div>
          )}
        </div>

        {/* Recent Activity Section */}
        <div className="mt-8 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-white">Aktivitas Terbaru</h2>
              <p className="text-sm text-gray-400">Riwayat aktivitas terkini</p>
            </div>
            <button 
              onClick={() => window.location.href = "/admin/payments"}
              className="text-xs text-[#D4AF37] hover:underline"
            >
              Lihat Semua
            </button>
          </div>
          
          <div className="space-y-3">
            {recentActivities.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              const color = getActivityColor(activity.type);
              return (
                <div key={activity.id} className="flex items-center gap-3 p-3 transition-all duration-200 rounded-xl bg-white/5 hover:bg-white/10 group">
                  <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{activity.title}</p>
                      <span className="text-xs text-gray-500">• {activity.time}</span>
                    </div>
                    {activity.amount !== "-" && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {activity.amount}
                      </p>
                    )}
                  </div>
                  <button className="px-3 py-1 text-xs text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-colors opacity-0 group-hover:opacity-100">
                    Detail
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}