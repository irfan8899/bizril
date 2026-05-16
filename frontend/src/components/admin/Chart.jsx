import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

export default function Chart({ data, showLegend = false, height = 320 }) {
  
  // Format data jika kosong
  const hasData = data && data.length > 0;
  
  const chartData = {
    labels: hasData ? data.map((d) => {
      // Format tanggal lebih rapi
      const date = new Date(d.date);
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    }) : ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    
    datasets: [
      {
        label: "Total Booking",
        data: hasData ? data.map((d) => d.total) : [12, 19, 15, 17, 14, 23, 21],
        
        // Gold line
        borderColor: "#D4AF37",
        borderWidth: 2.5,
        tension: 0.4,
        
        // Point styling
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: "#D4AF37",
        pointBorderColor: "#0F1F1C",
        pointBorderWidth: 2,
        pointHoverBorderWidth: 2,
        pointHoverBorderColor: "#0F1F1C",
        
        // Fill gradient
        fill: true,
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: canvasCtx, chartArea } = chart;
          
          if (!chartArea) {
            return "rgba(212,175,55,0.1)";
          }
          
          const gradient = canvasCtx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, "rgba(212,175,55,0.4)");
          gradient.addColorStop(0.4, "rgba(212,175,55,0.15)");
          gradient.addColorStop(1, "rgba(212,175,55,0.02)");
          return gradient;
        },
      }
    ]
  };

  // Tambahan dataset untuk trend line jika diperlukan
  if (hasData && data.length > 1) {
    chartData.datasets.push({
      label: "Trend",
      data: data.map((d, i) => {
        // Simple moving average untuk trend
        const prev = data[i-1]?.total || d.total;
        const next = data[i+1]?.total || d.total;
        return Math.round((prev + d.total + next) / 3);
      }),
      borderColor: "rgba(255,255,255,0.2)",
      borderWidth: 1.5,
      borderDash: [5, 5],
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 0,
      fill: false,
    });
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    
    interaction: {
      mode: "index",
      intersect: false,
    },
    
    plugins: {
      legend: {
        display: showLegend,
        position: "top",
        align: "end",
        labels: {
          color: "#9CA3AF",
          font: {
            size: 11,
            family: "'Inter', sans-serif",
          },
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
          padding: 15,
        },
      },
      
      tooltip: {
        backgroundColor: "rgba(15, 31, 28, 0.95)",
        titleColor: "#D4AF37",
        bodyColor: "#E5E7EB",
        borderColor: "rgba(212,175,55,0.3)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        boxWidth: 8,
        boxHeight: 8,
        usePointStyle: true,
        titleFont: {
          size: 12,
          weight: "bold",
          family: "'Inter', sans-serif",
        },
        bodyFont: {
          size: 11,
          family: "'Inter', sans-serif",
        },
        callbacks: {
          title: (items) => {
            const date = hasData ? data[items[0].dataIndex]?.date : null;
            if (date) {
              return new Date(date).toLocaleDateString('id-ID', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              });
            }
            return items[0].label;
          },
          label: (context) => {
            let label = context.dataset.label || '';
            let value = context.raw;
            return `${label}: ${value} booking`;
          },
          afterBody: (items) => {
            if (items[0].datasetIndex === 0) {
              const total = context => {
                const dataSet = context.chart.data.datasets[0].data;
                const sum = dataSet.reduce((a, b) => a + b, 0);
                return `Total: ${sum} booking`;
              };
              return [total(items[0])];
            }
            return [];
          }
        }
      },
    },
    
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 10,
            family: "'Inter', sans-serif",
          },
          maxRotation: 45,
          minRotation: 0,
        },
        border: {
          display: false,
        },
      },
      
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(255,255,255,0.05)",
          drawBorder: false,
          lineWidth: 1,
          tickLength: 0,
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 10,
            family: "'Inter', sans-serif",
          },
          padding: 8,
          stepSize: (max) => {
            const dataMax = hasData ? Math.max(...data.map(d => d.total)) : 30;
            if (dataMax <= 20) return 5;
            if (dataMax <= 50) return 10;
            return 20;
          },
          callback: (value) => value.toLocaleString(),
        },
        border: {
          display: false,
        },
      },
    },
    
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        hoverRadius: 8,
        hoverBorderWidth: 2,
      },
    },
    
    animation: {
      duration: 1000,
      easing: "easeOutQuart",
      onComplete: () => {
        // Optional: callback when animation completes
      },
    },
    
    transitions: {
      show: {
        animations: {
          x: { from: 0 },
          y: { from: 0 },
        },
      },
      hide: {
        animations: {
          x: { to: 0 },
          y: { to: 0 },
        },
      },
    },
    
    // Empty state handling
    layout: {
      padding: {
        left: 5,
        right: 5,
        top: 10,
        bottom: 5,
      },
    },
  };

  // Empty state component
  if (!hasData) {
    return (
      <div className="relative flex flex-col items-center justify-center" style={{ height: `${height}px` }}>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white/5">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <p className="text-sm text-gray-400">Belum ada data booking</p>
          <p className="mt-1 text-xs text-gray-500">Data akan muncul setelah ada booking</p>
        </div>
      </div>
    );
  }

  // Calculate max value untuk dashboard stat
  const maxValue = Math.max(...data.map(d => d.total));
  const averageValue = Math.round(data.reduce((a, b) => a + b.total, 0) / data.length);
  const trend = data.length > 1 ? (data[data.length - 1].total - data[0].total) : 0;
  const trendUp = trend > 0;

  return (
    <div className="relative w-full" style={{ height: `${height}px` }}>
      {/* Background Glow Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>
      
      {/* Stats Overlay (optional) */}
      <div className="absolute top-0 right-0 z-10 hidden p-3 border rounded-xl bg-black/40 backdrop-blur-sm border-white/10 lg:block">
        <div className="text-right">
          <p className="text-xs text-gray-400">Tertinggi</p>
          <p className="text-lg font-bold text-[#D4AF37]">{maxValue} booking</p>
        </div>
        <div className="w-px h-8 mx-3 bg-white/10" />
        <div className="text-right">
          <p className="text-xs text-gray-400">Rata-rata</p>
          <p className="text-lg font-bold text-white">{averageValue}/hari</p>
        </div>
        <div className="w-px h-8 mx-3 bg-white/10" />
        <div className="text-right">
          <p className="text-xs text-gray-400">Trend</p>
          <div className="flex items-center gap-1">
            <span className={`text-lg font-bold ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
              {trend > 0 ? '+' : ''}{trend}
            </span>
            <svg className={`w-4 h-4 ${trendUp ? 'text-green-400' : 'text-red-400 rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Main Chart */}
      <Line data={chartData} options={options} />
      
      {/* Custom CSS for chart animations */}
      <style>{`
        @keyframes chartPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .chart-glow {
          animation: chartPulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}