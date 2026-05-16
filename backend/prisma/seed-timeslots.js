// backend/prisma/seed-timeslots.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function seedTimeSlots() {
  const slots = [
    { startTime: "08:00", endTime: "09:00" },
    { startTime: "09:00", endTime: "10:00" },
    { startTime: "10:00", endTime: "11:00" },
    { startTime: "11:00", endTime: "12:00" },
    { startTime: "12:00", endTime: "13:00" },
    { startTime: "13:00", endTime: "14:00" },
    { startTime: "14:00", endTime: "15:00" },
    { startTime: "15:00", endTime: "16:00" },
    { startTime: "16:00", endTime: "17:00" },
    { startTime: "17:00", endTime: "18:00" },
    { startTime: "18:00", endTime: "19:00" },
    { startTime: "19:00", endTime: "20:00" },
    { startTime: "20:00", endTime: "21:00" },
    { startTime: "21:00", endTime: "22:00" },
  ];

  console.log("🕐 Seeding time slots...");

  for (const slot of slots) {
    // Cek apakah slot sudah ada
    const existingSlot = await prisma.timeSlot.findFirst({
      where: {
        startTime: slot.startTime,
        endTime: slot.endTime
      }
    });

    if (!existingSlot) {
      await prisma.timeSlot.create({
        data: slot
      });
      console.log(`✅ Created: ${slot.startTime} - ${slot.endTime}`);
    } else {
      console.log(`⏭️ Already exists: ${slot.startTime} - ${slot.endTime}`);
    }
  }

  console.log("✅ Time slots seeding completed!");
}

seedTimeSlots()
  .catch((error) => {
    console.error("❌ Error seeding time slots:", error);
  })
  .finally(() => prisma.$disconnect());