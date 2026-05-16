import {
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  WrenchScrewdriverIcon,
  PlayCircleIcon,
  PauseCircleIcon,
  EyeIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

export default function StatusBadge({ status, size = "md", showIcon = true, className = "" }) {
  
  const statusMap = {
    // Unit Status
    AVAILABLE: { 
      text: "Available", 
      color: "green",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      icon: CheckCircleIcon,
    },
    MAINTENANCE: { 
      text: "Maintenance", 
      color: "orange",
      bgColor: "bg-orange-500/20",
      textColor: "text-orange-400",
      borderColor: "border-orange-500/30",
      icon: WrenchScrewdriverIcon,
    },
    UNAVAILABLE: { 
      text: "Unavailable", 
      color: "red",
      bgColor: "bg-red-500/20",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      icon: XCircleIcon,
    },
    
    // Booking Status
    PENDING_PAYMENT: { 
      text: "Menunggu Bayar", 
      color: "yellow",
      bgColor: "bg-yellow-500/20",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      icon: ClockIcon,
    },
    PARTIAL_PAID: { 
      text: "DP Dibayar", 
      color: "blue",
      bgColor: "bg-blue-500/20",
      textColor: "text-blue-400",
      borderColor: "border-blue-500/30",
      icon: PlayCircleIcon,
    },
    CONFIRMED: { 
      text: "Confirmed", 
      color: "green",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      icon: CheckCircleIcon,
    },
    COMPLETED: { 
      text: "Selesai", 
      color: "emerald",
      bgColor: "bg-emerald-500/20",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/30",
      icon: CheckCircleIcon,
    },
    CANCELLED: { 
      text: "Dibatalkan", 
      color: "gray",
      bgColor: "bg-gray-500/20",
      textColor: "text-gray-400",
      borderColor: "border-gray-500/30",
      icon: XCircleIcon,
    },
    
    // Payment Status
    PENDING: { 
      text: "Pending", 
      color: "yellow",
      bgColor: "bg-yellow-500/20",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      icon: ClockIcon,
    },
    SUCCESS: { 
      text: "Success", 
      color: "green",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      icon: CheckCircleIcon,
    },
    FAILED: { 
      text: "Failed", 
      color: "red",
      bgColor: "bg-red-500/20",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      icon: XCircleIcon,
    },
    EXPIRED: { 
      text: "Expired", 
      color: "gray",
      bgColor: "bg-gray-500/20",
      textColor: "text-gray-400",
      borderColor: "border-gray-500/30",
      icon: ExclamationTriangleIcon,
    },
    REFUNDED: { 
      text: "Refunded", 
      color: "purple",
      bgColor: "bg-purple-500/20",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/30",
      icon: ShieldCheckIcon,
    },
    
    // Verification Status
    VERIFIED: { 
      text: "Terverifikasi", 
      color: "green",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      icon: ShieldCheckIcon,
    },
    PAID: { 
      text: "Menunggu Verifikasi", 
      color: "yellow",
      bgColor: "bg-yellow-500/20",
      textColor: "text-yellow-400",
      borderColor: "border-yellow-500/30",
      icon: ClockIcon,
    },
    REJECTED: { 
      text: "Ditolak", 
      color: "red",
      bgColor: "bg-red-500/20",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      icon: XCircleIcon,
    },
    
    // User Status
    ACTIVE: { 
      text: "Active", 
      color: "green",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      borderColor: "border-green-500/30",
      icon: CheckCircleIcon,
    },
    INACTIVE: { 
      text: "Inactive", 
      color: "gray",
      bgColor: "bg-gray-500/20",
      textColor: "text-gray-400",
      borderColor: "border-gray-500/30",
      icon: PauseCircleIcon,
    },
    BANNED: { 
      text: "Banned", 
      color: "red",
      bgColor: "bg-red-500/20",
      textColor: "text-red-400",
      borderColor: "border-red-500/30",
      icon: XCircleIcon,
    },
  };

  const sizeVariants = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  const config = statusMap[status] || { 
    text: status || "Unknown", 
    color: "gray",
    bgColor: "bg-gray-500/20",
    textColor: "text-gray-400",
    borderColor: "border-gray-500/30",
    icon: ExclamationTriangleIcon,
  };
  
  const IconComponent = config.icon;
  const sizeClass = sizeVariants[size] || sizeVariants.md;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${config.bgColor} ${config.textColor} ${config.borderColor} ${sizeClass} ${className}`}
    >
      {showIcon && IconComponent && (
        <IconComponent className={`${size === "sm" ? "w-3 h-3" : size === "lg" ? "w-4 h-4" : "w-3.5 h-3.5"}`} />
      )}
      {config.text}
    </span>
  );
}

// ================= DOT BADGE (tanpa teks) =================
export function DotBadge({ status, size = "md" }) {
  const statusDotMap = {
    AVAILABLE: "bg-green-500",
    MAINTENANCE: "bg-orange-500",
    UNAVAILABLE: "bg-red-500",
    PENDING_PAYMENT: "bg-yellow-500",
    CONFIRMED: "bg-green-500",
    COMPLETED: "bg-emerald-500",
    CANCELLED: "bg-gray-500",
    SUCCESS: "bg-green-500",
    FAILED: "bg-red-500",
    PENDING: "bg-yellow-500",
    ACTIVE: "bg-green-500",
    INACTIVE: "bg-gray-500",
  };

  const sizeMap = {
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3",
  };

  const dotColor = statusDotMap[status] || "bg-gray-500";
  const dotSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`${dotColor} ${dotSize} rounded-full animate-pulse`} />
  );
}

// ================= OUTLINED BADGE =================
export function OutlinedBadge({ status, size = "md" }) {
  const statusOutlineMap = {
    AVAILABLE: "border-green-500 text-green-500",
    MAINTENANCE: "border-orange-500 text-orange-500",
    PENDING_PAYMENT: "border-yellow-500 text-yellow-500",
    CONFIRMED: "border-green-500 text-green-500",
    CANCELLED: "border-gray-500 text-gray-500",
    SUCCESS: "border-green-500 text-green-500",
    FAILED: "border-red-500 text-red-500",
  };

  const sizeMap = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  const config = statusOutlineMap[status] || { border: "border-gray-500 text-gray-500" };
  const text = statusMap[status]?.text || status || "Unknown";

  return (
    <span className={`inline-flex items-center rounded-full border font-medium ${sizeMap[size]} ${config}`}>
      {text}
    </span>
  );
}