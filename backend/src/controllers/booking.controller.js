import prisma from "../config/prisma.js";
// Hapus import io dari server.js untuk hindari circular dependency
// import { io } from "../server.js"; // ← HAPUS INI

// Gunakan ini sebagai gantinya
let ioInstance = null;
export const setIo = (io) => { ioInstance = io; };

//////////////////////////////////////////////////
// CREATE BOOKING (HOLD SYSTEM)
//////////////////////////////////////////////////
export const createBooking = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      unitId,
      bookingDate,
      timeSlotId,
      namaPemesan,
      phone
    } = req.body;

    // Validasi input
    if (!unitId || !bookingDate || !namaPemesan || !phone) {
      return res.status(400).json({ message: "Semua field wajib diisi" });
    }

    const unit = await prisma.unit.findUnique({
      where: { id: Number(unitId) },
      include: { service: true }
    });

    if (!unit) {
      return res.status(404).json({ message: "Unit tidak ditemukan" });
    }

    let totalPrice = unit.price;

    // Apply diskon
    if (unit.isDiscountActive && unit.discountValue) {
      if (unit.discountType === "PERCENT") {
        totalPrice = totalPrice - (totalPrice * unit.discountValue / 100);
      }
      if (unit.discountType === "FIXED") {
        totalPrice = totalPrice - unit.discountValue;
      }
      if (totalPrice < 0) totalPrice = 0;
    }

    // Deteksi gedung
    const isGedung =
      unit.service.name.toLowerCase().includes("ballroom") ||
      unit.service.name.toLowerCase().includes("gsg");

    let dpAmount = 0;
    let remainingAmount = 0;

    if (isGedung) {
      dpAmount = Math.ceil(totalPrice * 0.3);
      remainingAmount = totalPrice - dpAmount;
    }

    // Hold 1 jam
    const expiredAt = new Date(Date.now() + 60 * 60 * 1000);

    // Cek apakah sudah ada booking HOLD untuk unit yang sama
    const existingHold = await prisma.booking.findFirst({
      where: {
        unitId: Number(unitId),
        bookingDate: new Date(bookingDate),
        status: "HOLD",
        expiredAt: { gt: new Date() }
      }
    });

    if (existingHold) {
      return res.status(409).json({ message: "Slot sedang di-hold oleh pengguna lain" });
    }

    const booking = await prisma.booking.create({
      data: {
        bookingCode: `BZR-${Date.now()}`,
        userId,
        unitId: Number(unitId),
        bookingDate: new Date(bookingDate),
        timeSlotId: timeSlotId ? Number(timeSlotId) : null,
        namaPemesan,
        phone,
        totalPrice,
        dpAmount,
        remainingAmount,
        status: "HOLD",
        expiredAt
      }
    });

    res.status(201).json({ message: "Booking berhasil", data: booking });

  } catch (err) {
    console.error("CREATE BOOKING ERROR:", err);
    res.status(500).json({ message: "Gagal booking" });
  }
};

//////////////////////////////////////////////////
// GET MY BOOKINGS
//////////////////////////////////////////////////
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.user.id },
      include: {
        unit: { include: { service: true } },
        payments: true,
        timeSlot: true
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(bookings);

  } catch (err) {
    console.error("GET MY BOOKINGS ERROR:", err);
    res.status(500).json({ message: "Gagal ambil booking" });
  }
};

//////////////////////////////////////////////////
// GET BOOKING BY ID (dengan validasi kepemilikan)
//////////////////////////////////////////////////
export const getBookingById = async (req, res) => {
  try {
    const bookingId = Number(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        unit: { include: { service: true } },
        payments: true,
        timeSlot: true
      }
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking tidak ditemukan" });
    }

    // Cek apakah user pemilik booking atau admin
    if (booking.userId !== userId && userRole !== "ADMIN_OPS" && userRole !== "SUPER_ADMIN") {
      return res.status(403).json({ message: "Akses ditolak" });
    }

    res.json(booking);

  } catch (err) {
    console.error("GET BOOKING BY ID ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// CHECK DATE (FIXED)
//////////////////////////////////////////////////
export const checkDate = async (req, res) => {
  try {
    const { unitId, bookingDate } = req.query;
    const now = new Date();

    if (!unitId || !bookingDate) {
      return res.status(400).json({ message: "unitId dan bookingDate wajib diisi" });
    }

    const booking = await prisma.booking.findFirst({
      where: {
        unitId: Number(unitId),
        bookingDate: new Date(bookingDate),
        OR: [
          { status: { in: ["CONFIRMED", "PAID", "PARTIAL_PAID"] } },
          { status: "HOLD", expiredAt: { gt: now } }
        ]
      }
    });

    res.json({ isBooked: !!booking });

  } catch (err) {
    console.error("CHECK DATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// BLOCKED DATES
//////////////////////////////////////////////////
export const getBlockedDatesDaily = async (req, res) => {
  try {
    const { unitId } = req.query;
    const now = new Date();

    if (!unitId) {
      return res.status(400).json({ message: "unitId wajib diisi" });
    }

    const bookings = await prisma.booking.findMany({
      where: {
        unitId: Number(unitId),
        OR: [
          { status: { in: ["CONFIRMED", "PAID", "PARTIAL_PAID"] } },
          { status: "HOLD", expiredAt: { gt: now } }
        ]
      },
      select: { bookingDate: true }
    });

    const blockedDates = bookings.map(b =>
      b.bookingDate.toISOString().slice(0, 10)
    );

    res.json([...new Set(blockedDates)]); // Remove duplicates

  } catch (err) {
    console.error("BLOCKED DATES ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// ADMIN GET ALL
//////////////////////////////////////////////////
export const getAllBookingsAdmin = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: true,
        unit: { include: { service: true } },
        payments: true
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(bookings);

  } catch (err) {
    console.error("GET ALL BOOKINGS ADMIN ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// ADMIN CANCEL
//////////////////////////////////////////////////
export const cancelBookingByAdmin = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const booking = await prisma.booking.findUnique({ where: { id } });

    if (!booking) {
      return res.status(404).json({ message: "Booking tidak ditemukan" });
    }

    await prisma.booking.update({
      where: { id },
      data: { status: "CANCELLED" }
    });

    res.json({ message: "Booking dibatalkan" });

  } catch (err) {
    console.error("CANCEL BOOKING ADMIN ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};