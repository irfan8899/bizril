import express from "express";
import prisma from "../config/prisma.js";

import {
  loginAdmin,
  createAdmin,
  getAdmins
} from "../controllers/admin.controller.js";

import { verifyToken } from "../middlewares/verifyToken.js";
import { isSuperAdmin } from "../middlewares/isAdminOps.js";

const router = express.Router();

// ================= LOGIN =================
router.post("/login", loginAdmin);

// ================= ADMIN MANAGEMENT =================
router.get("/", verifyToken, isSuperAdmin, getAdmins);
router.post("/", verifyToken, isSuperAdmin, createAdmin);

// ================= DASHBOARD =================
router.get("/dashboard", verifyToken, async (req, res) => {
  try {

    // ================= TOTAL BOOKING =================
    const totalBooking = await prisma.booking.count();

    // ================= CONFIRMED =================
    const confirmed = await prisma.booking.count({
      where: { status: "CONFIRMED" }
    });

    // ================= REVENUE =================
    const revenue = await prisma.payment.aggregate({
      where: { status: "SUCCESS" },
      _sum: { amount: true }
    });

    // ================= CHART (7 HARI TERAKHIR) =================
    const last7Days = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const start = new Date(date.setHours(0, 0, 0, 0));
      const end = new Date(date.setHours(23, 59, 59, 999));

      const count = await prisma.booking.count({
        where: {
          createdAt: {
            gte: start,
            lte: end
          }
        }
      });

      last7Days.push({
        date: start.toISOString().slice(0, 10),
        total: count
      });
    }

    // ================= RESPONSE =================
    res.json({
      totalBooking,
      confirmed,
      revenue: revenue._sum.amount || 0,
      chart: last7Days
    });

  } catch (err) {
    console.error("DASHBOARD ERROR:", err);
    res.status(500).json({
      message: "Gagal ambil data dashboard"
    });
  }
});

export default router;