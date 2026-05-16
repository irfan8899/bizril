import { useEffect, useState } from "react";

export default function CountdownTimer({ expiredAt, onExpire }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const end = new Date(expiredAt);
      const diff = end - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft("00:00:00");
        onExpire && onExpire();
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft(
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [expiredAt]);

  return (
    <div className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg shadow">
      ⏳ Sisa waktu: {timeLeft}
    </div>
  );
}