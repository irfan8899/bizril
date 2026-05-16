import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from "@heroicons/react/24/outline";

export default function StatCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  onClick, 
  trend, 
  trendValue,
  color = "primary",
  loading = false,
  className = ""
}) {
  
  const colorVariants = {
    primary: {
      bg: "from-blue-500/10 to-blue-600/5",
      border: "border-blue-500/20",
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-400",
      valueColor: "text-white",
    },
    success: {
      bg: "from-green-500/10 to-green-600/5",
      border: "border-green-500/20",
      iconBg: "bg-green-500/20",
      iconColor: "text-green-400",
      valueColor: "text-green-400",
    },
    warning: {
      bg: "from-yellow-500/10 to-yellow-600/5",
      border: "border-yellow-500/20",
      iconBg: "bg-yellow-500/20",
      iconColor: "text-yellow-400",
      valueColor: "text-yellow-400",
    },
    danger: {
      bg: "from-red-500/10 to-red-600/5",
      border: "border-red-500/20",
      iconBg: "bg-red-500/20",
      iconColor: "text-red-400",
      valueColor: "text-red-400",
    },
    gold: {
      bg: "from-[#D4AF37]/10 to-[#C59B27]/5",
      border: "border-[#D4AF37]/20",
      iconBg: "bg-[#D4AF37]/20",
      iconColor: "text-[#D4AF37]",
      valueColor: "text-[#D4AF37]",
    },
    purple: {
      bg: "from-purple-500/10 to-purple-600/5",
      border: "border-purple-500/20",
      iconBg: "bg-purple-500/20",
      iconColor: "text-purple-400",
      valueColor: "text-purple-400",
    },
  };

  const variant = colorVariants[color] || colorVariants.primary;
  const isTrendUp = trend === "up";

  if (loading) {
    return (
      <div className={`relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br ${variant.bg} backdrop-blur-sm border ${variant.border} ${className}`}>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="w-20 h-4 rounded bg-white/10 animate-pulse" />
            <div className="w-32 h-8 rounded bg-white/10 animate-pulse" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/10 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br ${variant.bg} backdrop-blur-sm border ${variant.border} transition-all duration-300 ${
        onClick ? "cursor-pointer hover:scale-105 hover:shadow-xl hover:border-[#D4AF37]/30" : ""
      } ${className}`}
    >
      {/* Background Decoration */}
      <div className="absolute w-32 h-32 rounded-full -top-10 -right-10 bg-gradient-to-br from-white/5 to-transparent blur-2xl" />
      <div className={`absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${variant.bg.split(' ')[1]} opacity-30 blur-2xl group-hover:opacity-50 transition-opacity`} />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-gray-400">{title}</p>
            <p className={`mt-2 text-2xl font-bold lg:text-3xl ${variant.valueColor}`}>
              {value}
            </p>
            {subtitle && (
              <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
            )}
          </div>
          
          {Icon && (
            <div className={`p-2.5 rounded-xl ${variant.iconBg} shadow-lg`}>
              <Icon className={`w-5 h-5 ${variant.iconColor}`} />
            </div>
          )}
        </div>

        {/* Trend Indicator */}
        {trendValue && (
          <div className={`flex items-center gap-1 mt-3 text-xs ${isTrendUp ? "text-green-400" : "text-red-400"}`}>
            {isTrendUp ? (
              <ArrowTrendingUpIcon className="w-3 h-3" />
            ) : (
              <ArrowTrendingDownIcon className="w-3 h-3" />
            )}
            <span>{trendValue}</span>
            <span className="ml-1 text-gray-500">dari periode sebelumnya</span>
          </div>
        )}
      </div>

      {/* Bottom Glow Line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

// ================= COMPACT STAT CARD =================
export function CompactStatCard({ title, value, icon: Icon, color = "primary" }) {
  const colorVariants = {
    primary: "from-blue-500/10 to-blue-600/5 border-blue-500/20",
    success: "from-green-500/10 to-green-600/5 border-green-500/20",
    warning: "from-yellow-500/10 to-yellow-600/5 border-yellow-500/20",
    danger: "from-red-500/10 to-red-600/5 border-red-500/20",
    gold: "from-[#D4AF37]/10 to-[#C59B27]/5 border-[#D4AF37]/20",
  };

  const iconVariants = {
    primary: "bg-blue-500/20 text-blue-400",
    success: "bg-green-500/20 text-green-400",
    warning: "bg-yellow-500/20 text-yellow-400",
    danger: "bg-red-500/20 text-red-400",
    gold: "bg-[#D4AF37]/20 text-[#D4AF37]",
  };

  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br ${colorVariants[color]} backdrop-blur-sm border transition-all duration-300 hover:scale-105`}>
      <div className={`p-2 rounded-lg ${iconVariants[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-gray-400">{title}</p>
        <p className="text-xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

// ================= MINI STAT CARD =================
export function MiniStatCard({ label, value, change }) {
  const isPositive = change > 0;
  
  return (
    <div className="text-center">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
      {change !== undefined && (
        <p className={`text-xs ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{change}%
        </p>
      )}
    </div>
  );
}