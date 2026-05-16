import prisma from "../config/prisma.js";
import { sendWhatsApp } from "../services/whatsapp.service.js";

export const autoCancelBookings = async () => {
  try {
    const now = new Date();

    // 🔴 HOLD 1 JAM
    const expiredHold = await prisma.booking.findMany({
      where: {
        status: "HOLD",
        expiredAt: { lt: now }
      }
    });

    for (const b of expiredHold) {
      await prisma.booking.update({
        where: { id: b.id },
        data: { status: "CANCELLED" }
      });
    }

    // 🔴 DP 96 JAM
    const expiredDP = await prisma.booking.findMany({
      where: {
        status: "PARTIAL_PAID",
        expiredAt: { lt: now }
      }
    });

    for (const b of expiredDP) {
      await prisma.booking.update({
        where: { id: b.id },
        data: { status: "CANCELLED" }
      });

      await sendWhatsApp(
        b.phone,
        `Booking dibatalkan ❌
Kode: ${b.bookingCode}

DP hangus karena tidak dilunasi dalam 4 hari.
Silakan booking ulang 🙏`
      );
    }

    console.log("HOLD expired:", expiredHold.length);
    console.log("DP expired:", expiredDP.length);

  } catch (err) {
    console.error(err);
  }
};