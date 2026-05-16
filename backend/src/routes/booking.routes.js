import express from "express";

import {
  createBooking,
  getBookingById,
  getMyBookings,
  getAllBookingsAdmin,
  cancelBookingByAdmin,
  getBlockedDatesDaily,
  checkDate
} from "../controllers/booking.controller.js";

import { authUser } from "../middlewares/authUser.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { isAdminOps } from "../middlewares/isAdminOps.js";

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.get("/blocked-dates", getBlockedDatesDaily);
router.get("/check-date", checkDate);

// ================= USER ROUTES (Login required) =================
router.post("/", authUser, createBooking);
router.get("/my", authUser, getMyBookings);
router.get("/:id", authUser, getBookingById);

// ================= ADMIN ROUTES =================
router.get("/admin/all", verifyToken, isAdminOps, getAllBookingsAdmin);
router.patch("/:id/cancel", verifyToken, isAdminOps, cancelBookingByAdmin);

export default router;