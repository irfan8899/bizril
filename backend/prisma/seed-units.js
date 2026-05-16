import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const services = await prisma.service.findMany();
  const byName = (n) => services.find(s => s.name === n)?.id;

  // GEDUNG (DAILY)
  await prisma.unit.createMany({
    data: [
      { serviceId: byName("Gedung Serba Guna"), name: "GSG Utama", price: 5000000, capacity: 500 },
      { serviceId: byName("Ballroom"), name: "Ballroom A", price: 7500000, capacity: 300 },
      { serviceId: byName("Aula Fakultas"), name: "Aula Fakultas Ekonomi", price: 2000000, capacity: 150 },
      { serviceId: byName("Meeting Room"), name: "Meeting Room 1", price: 500000, capacity: 30 },
      { serviceId: byName("Guest House"), name: "Guest House VIP", price: 1200000, capacity: 4 }
    ].filter(u => u.serviceId),
    skipDuplicates: true
  });

  // OLAHRAGA (HOURLY)
  await prisma.unit.createMany({
    data: [
      { serviceId: byName("Fasilitas Olahraga"), name: "Futsal Indoor", price: 150000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Futsal Outdoor", price: 100000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Badminton Lap. 1", price: 50000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Badminton Lap. 2", price: 50000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Badminton Lap. 3", price: 50000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Kolam Renang Putra", price: 30000 },
      { serviceId: byName("Fasilitas Olahraga"), name: "Kolam Renang Putri", price: 30000 }
    ].filter(u => u.serviceId),
    skipDuplicates: true
  });

  // KENDARAAN (DAILY)
  await prisma.unit.createMany({
    data: [
      { serviceId: byName("Kendaraan Operasional"), name: "Toyota Avanza", price: 700000 },
      { serviceId: byName("Kendaraan Operasional"), name: "Toyota Innova", price: 900000 },
      { serviceId: byName("Kendaraan Operasional"), name: "Toyota Hiace", price: 1500000 },
      { serviceId: byName("Kendaraan Operasional"), name: "Bus Mini", price: 2500000 }
    ].filter(u => u.serviceId),
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
