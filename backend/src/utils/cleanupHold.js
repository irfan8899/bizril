import prisma from "../config/prisma.js";

export const cleanupExpiredHolds = async () => {
  try {
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    const result = await prisma.booking.updateMany({
      where: {
        status: "PENDING_PAYMENT",
        createdAt: {
          lt: oneDayAgo
        }
      },
      data: {
        status: "CANCELLED"
      }
    });

    console.log("🧹 CLEAN:", result.count);

  } catch (err) {
    console.error("CLEAN ERROR:", err);
  }
};