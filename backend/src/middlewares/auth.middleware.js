import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token tidak ada" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT VERIFY ERROR:", err.message);
    res.status(401).json({ message: "Token tidak valid" });
  }
};

// Auth untuk user biasa
export const authUser = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token tidak ada" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Cek apakah user masih ada di database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id }
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ message: "Akun tidak aktif atau tidak ditemukan" });
    }

    req.user = { ...decoded, role: "USER" };
    next();
  } catch (err) {
    console.error("AUTH USER ERROR:", err.message);
    res.status(401).json({ message: "Token tidak valid" });
  }
};

// Auth untuk admin ops
export const isAdminOps = async (req, res, next) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const admin = await prisma.admin.findUnique({
      where: { id: userId }
    });

    if (!admin || (admin.role !== "ADMIN_OPS" && admin.role !== "SUPER_ADMIN")) {
      return res.status(403).json({ message: "Akses ditolak. Bukan admin." });
    }

    req.admin = admin;
    next();
  } catch (err) {
    console.error("IS ADMIN OPS ERROR:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Auth untuk super admin
export const isSuperAdmin = async (req, res, next) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const admin = await prisma.admin.findUnique({
      where: { id: userId }
    });

    if (!admin || admin.role !== "SUPER_ADMIN") {
      return res.status(403).json({ message: "Akses ditolak. Hanya Super Admin." });
    }

    req.admin = admin;
    next();
  } catch (err) {
    console.error("IS SUPER ADMIN ERROR:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};