import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import cron from "node-cron";
import http from "http";
import { Server } from "socket.io";
import rateLimit from "express-rate-limit";
import fs from "fs";

import { autoCancelBookings } from "./jobs/autoCancel.job.js";
import authRoutes from "./routes/auth.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import reportRoutes from "./routes/report.routes.js";
import unitRoutes from "./routes/unit.routes.js";
import timeSlotRoutes from "./routes/timeslot.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import { startScheduler } from "./jobs/scheduler.js";
import { cleanupExpiredHolds } from "./utils/cleanupHold.js";
import eventRoutes from "./routes/event.routes.js";
import { setIo as setBookingIo } from "./controllers/booking.controller.js";
import { setIo as setPaymentIo } from "./controllers/payment.controller.js";

const app = express();

// =========================
// RATE LIMITING
// =========================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100, // maksimal 100 request per IP
  message: { message: "Terlalu banyak request, coba lagi nanti" },
  skip: (req) => req.path === "/admin/login", // skip untuk login
});

app.use("/api/", limiter);

// =========================
// CREATE SERVER + SOCKET
// =========================
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Socket.io connection
io.on("connection", (socket) => {
  console.log("⚡ User connected:", socket.id);

  // Join room berdasarkan role
  socket.on("join-admin", () => {
    socket.join("admin-room");
    console.log("👑 Admin joined room");
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// Export untuk digunakan di controller
export { io };

setBookingIo(io);
setPaymentIo(io);

// Fungsi notifikasi ke admin
export const notifyAdmins = (event, data) => {
  io.to("admin-room").emit(event, data);
};

// =========================
// CORS
// =========================
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// =========================
// CRON JOB AUTO CANCEL
// =========================
cron.schedule("0 * * * *", () => {
  autoCancelBookings();
});

// =========================
// FIX PATH ESM
// =========================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =========================
// MIDDLEWARE
// =========================
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


// Di server.js, tambahkan ini setelah static files

// Static files untuk uploads
app.use("/uploads", express.static(path.resolve("uploads")));

// 🔥 TAMBAHKAN INI - Route khusus untuk invoice
app.get("/uploads/invoices/:filename", (req, res) => {
  const filename = req.params.filename;
  const filepath = path.resolve("uploads", "invoices", filename);
  
  // Cek apakah file ada
  if (fs.existsSync(filepath)) {
    res.sendFile(filepath);
  } else {
    res.status(404).json({ message: "Invoice not found" });
  }
});

// =========================
// ROUTES
// =========================
app.use("/api/bookings", bookingRoutes);
app.use("/api/units", unitRoutes);
app.use("/api/timeslots", timeSlotRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);

// =========================
// ROOT
// =========================
app.get("/", (req, res) => {
  res.send("API BizRIL running...");
});

// =========================
// SCHEDULER
// =========================
startScheduler();

// Cleanup HOLD tiap 1 menit
setInterval(() => {
  cleanupExpiredHolds();
}, 60000);

// =========================
// ERROR HANDLER
// =========================
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      message: "File terlalu besar (max 10MB)",
    });
  }

  console.error("Error:", err.message);
  res.status(500).json({
    message: err.message || "Terjadi kesalahan server",
  });
});

// =========================
// START SERVER
// =========================
server.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});