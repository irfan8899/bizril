import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database BizRIL...");

  // =========================
  // 1. ADMIN DEFAULT
  // =========================
  const adminPassword = await bcrypt.hash("admin123", 10);

  await prisma.admin.createMany({
    data: [
      {
        email: "superadmin@bizril.com",
        password: adminPassword,
        role: "SUPER_ADMIN"
      },
      {
        email: "ops@bizril.com",
        password: adminPassword,
        role: "ADMIN_OPS"
      }
    ],
    skipDuplicates: true
  });

  console.log("✅ Admin seeded");

  // =========================
  // 2. SERVICES
  // =========================
  const services = await prisma.service.createMany({
    data: [
      // DAILY
      {
        name: "Gedung Serba Guna (GSG)",
        category: "Gedung Event",
        rentType: "DAILY"
      },
      {
        name: "Ballroom",
        category: "Gedung Event",
        rentType: "DAILY"
      },
      {
        name: "Kendaraan Operasional",
        category: "Transportasi",
        rentType: "DAILY"
      },

      // HOURLY
      {
        name: "Fasilitas Olahraga",
        category: "Olahraga",
        rentType: "HOURLY"
      },

      // MONTHLY
      {
        name: "Kantin Kampus",
        category: "Usaha",
        rentType: "MONTHLY"
      },

      // YEARLY
      {
        name: "Asrama Mahasiswa",
        category: "Hunian",
        rentType: "YEARLY"
      }
    ],
    skipDuplicates: true
  });

  console.log("✅ Services seeded");

  // =========================
  // 3. UNITS
  // =========================
  const gsg = await prisma.service.findFirst({
    where: { name: "Gedung Serba Guna (GSG)" }
  });

  const olahraga = await prisma.service.findFirst({
    where: { rentType: "HOURLY" }
  });

  const kendaraan = await prisma.service.findFirst({
    where: { name: "Kendaraan Operasional" }
  });

  const kantin = await prisma.service.findFirst({
    where: { rentType: "MONTHLY" }
  });

  const asrama = await prisma.service.findFirst({
    where: { rentType: "YEARLY" }
  });

  await prisma.unit.createMany({
    data: [
      // DAILY Units
      {
        serviceId: gsg.id,
        name: "GSG Utama",
        price: 5000000,
        capacity: 500
      },
      {
        serviceId: gsg.id,
        name: "Aula Seminar",
        price: 2500000,
        capacity: 200
      },

      // HOURLY Units
      {
        serviceId: olahraga.id,
        name: "Lapangan Futsal Indoor",
        price: 150000
      },
      {
        serviceId: olahraga.id,
        name: "Lapangan Badminton 1",
        price: 80000
      },
      {
        serviceId: olahraga.id,
        name: "Kolam Renang Putra",
        price: 50000
      },

      // Kendaraan
      {
        serviceId: kendaraan.id,
        name: "Toyota Avanza",
        price: 600000
      },
      {
        serviceId: kendaraan.id,
        name: "Toyota Hiace",
        price: 1200000
      },

      // Kantin
      {
        serviceId: kantin.id,
        name: "Kantin Blok A",
        price: 3000000
      },
      {
        serviceId: kantin.id,
        name: "Kios Depan Kampus",
        price: 2500000
      },

      // Asrama
      {
        serviceId: asrama.id,
        name: "Asrama Putra Kamar 101",
        price: 7000000,
        capacity: 2
      },
      {
        serviceId: asrama.id,
        name: "Asrama Putri Kamar 202",
        price: 7000000,
        capacity: 2
      }
    ]
  });

  console.log("✅ Units seeded");

  // =========================
  // 4. TIME SLOTS (HOURLY)
  // =========================
  await prisma.timeSlot.createMany({
    data: [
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
      { startTime: "20:00", endTime: "21:00" }
    ],
    skipDuplicates: true
  });

  console.log("✅ TimeSlots seeded");

  console.log("🎉 SEEDING DONE BOS!");
}

main()
  .catch((e) => {
    console.error("❌ SEED ERROR:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
