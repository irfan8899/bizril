import cron from "node-cron";
import { autoCancelBookings } from "./autoCancel.job.js";

// ===============================
// Scheduler Aktif
// ===============================
export const startScheduler = () => {
  console.log("✅ Scheduler aktif...");

  // jalan tiap 1 jam
  cron.schedule("0 * * * *", async () => {
    await autoCancelBookings();
  });
};
