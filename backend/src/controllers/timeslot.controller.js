import prisma from "../config/prisma.js";

// GET /api/timeslots/available?unitId=&bookingDate=
export const getAvailableTimeSlots = async (req, res) => {
  try {
    const { unitId, bookingDate } = req.query;

    // Validasi parameter
    if (!unitId || !bookingDate) {
      return res.status(400).json({ 
        error: "Parameter unitId dan bookingDate wajib diisi" 
      });
    }

    console.log("🔍 Fetching slots for:", { unitId, bookingDate });

    // 1. Ambil semua time slot yang aktif
    const allSlots = await prisma.timeSlot.findMany({
      where: { isActive: true },
      orderBy: { startTime: "asc" }
    });

    console.log(`📋 Total slots: ${allSlots.length}`);

    // 2. Cari booking yang sudah terkonfirmasi untuk tanggal tersebut
    const startOfDay = new Date(bookingDate);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(bookingDate);
    endOfDay.setHours(23, 59, 59, 999);

    const bookedBookings = await prisma.booking.findMany({
      where: {
        unitId: Number(unitId),
        bookingDate: {
          gte: startOfDay,
          lte: endOfDay
        },
        status: {
          in: ["CONFIRMED", "PAID", "PARTIAL_PAID", "HOLD"]
        }
      },
      select: { timeSlotId: true }
    });

    // 3. Ambil ID slot yang sudah di-booking
    const bookedSlotIds = new Set(
      bookedBookings
        .map(b => b.timeSlotId)
        .filter(id => id !== null)
    );

    console.log(`📌 Booked slot IDs:`, [...bookedSlotIds]);

    // 4. Generate response dengan status availability
    const slotsWithAvailability = allSlots.map(slot => ({
      id: slot.id,
      startTime: slot.startTime,
      endTime: slot.endTime,
      isAvailable: !bookedSlotIds.has(slot.id)
    }));

    console.log(`✅ Returning ${slotsWithAvailability.length} slots`);

    res.json(slotsWithAvailability);

  } catch (error) {
    console.error("❌ Error in getAvailableTimeSlots:", error);
    res.status(500).json({ 
      error: "Terjadi kesalahan server",
      message: error.message 
    });
  }
};

// GET /api/timeslots/check?unitId=&date=&slotId=
export const checkSlotAvailability = async (req, res) => {
  try {
    const { unitId, date, slotId } = req.query;

    if (!unitId || !date || !slotId) {
      return res.status(400).json({ 
        error: "Parameter unitId, date, dan slotId wajib diisi" 
      });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const existingBooking = await prisma.booking.findFirst({
      where: {
        unitId: Number(unitId),
        bookingDate: {
          gte: startOfDay,
          lte: endOfDay
        },
        timeSlotId: Number(slotId),
        status: {
          in: ["CONFIRMED", "PAID", "PARTIAL_PAID", "HOLD"]
        }
      }
    });

    res.json({ available: !existingBooking });

  } catch (error) {
    console.error("❌ Error in checkSlotAvailability:", error);
    res.status(500).json({ error: error.message });
  }
};