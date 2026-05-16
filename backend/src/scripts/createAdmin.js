import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function createAdmin() {
  const password = await bcrypt.hash("admin123", 10);

  await prisma.admin.create({
    data: {
      email: "admin@bizril.com",
      password,
      role: "admin"
    }
  });

  console.log("Admin berhasil dibuat");
}

createAdmin();
