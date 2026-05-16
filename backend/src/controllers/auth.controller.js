import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ============================
// REGISTER USER
// ============================
export const register = async (req, res) => {
  const { name, email, phone, password } = req.body;

  const exist = await prisma.user.findUnique({ where: { email } });
  if (exist) return res.status(400).json({ message: "Email sudah digunakan" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, phone, password: hashed }
  });

  res.json({ message: "Register berhasil", user });
};

// ============================
// LOGIN USER
// ============================
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: "Email tidak ditemukan" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign(
    { id: user.id, role: "USER" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, user });
};

export const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true
      }
    });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Gagal ambil user" });
  }
};