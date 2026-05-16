import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.service.createMany({
    data: [
      { name: "Gedung Serba Guna", category: "GEDUNG", rentType: "DAILY" },
      { name: "Ballroom", category: "GEDUNG", rentType: "DAILY" },
      { name: "Aula Fakultas", category: "GEDUNG", rentType: "DAILY" },
      { name: "Meeting Room", category: "GEDUNG", rentType: "DAILY" },
      { name: "Guest House", category: "GEDUNG", rentType: "DAILY" },

      { name: "Fasilitas Olahraga", category: "OLAHRAGA", rentType: "HOURLY" },

      { name: "Kendaraan Operasional", category: "KENDARAAN", rentType: "DAILY" },

      { name: "Kantin", category: "USAHA", rentType: "MONTHLY" },
      { name: "Kios", category: "USAHA", rentType: "MONTHLY" },

      { name: "Asrama", category: "HUNIAN", rentType: "YEARLY" }
    ],
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
