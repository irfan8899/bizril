import express from "express";

import {
  createUnit,
  getUnits,
  getUnitsPublic,
  updateUnit,
  deleteUnit,
  toggleUnitStatus
} from "../controllers/unit.controller.js";

import { verifyToken } from "../middlewares/verifyToken.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import { upload } from "../middlewares/upload.js";

import prisma from "../config/prisma.js";

const router = express.Router();

// ============================
// PUBLIC
// ============================
router.get("/public", getUnitsPublic);
router.get("/public/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const unit = await prisma.unit.findUnique({
      where: { id },
      include: {
        service: true,
        images: true
      }
    });
    
    if (!unit) {
      return res.status(404).json({ message: "Unit tidak ditemukan" });
    }
    
    res.json(unit);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil unit" });
  }
});

// ============================
// ADMIN
// ============================
router.get("/", verifyToken, getUnits);
router.post("/", verifyToken, isSuperAdmin, createUnit);
router.put("/:id", verifyToken, isSuperAdmin, updateUnit);
router.delete("/:id", verifyToken, isSuperAdmin, deleteUnit);
router.patch("/:id/status", verifyToken, isSuperAdmin, toggleUnitStatus);

// ============================
// 🔥 UPLOAD MULTIPLE IMAGE
// ============================
router.post(
  "/:id/images",
  verifyToken,
  isSuperAdmin,
  upload.array("images", 10),
  async (req, res) => {
    try {
      const unitId = Number(req.params.id);

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          message: "Tidak ada file diupload"
        });
      }

      const data = req.files.map(file => ({
        unitId,
        imageUrl: `/uploads/units/${file.filename}`
      }));

      await prisma.unitImage.createMany({ data });

      res.json({
        message: "Upload gambar berhasil"
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Gagal upload gambar",
        error: err.message
      });
    }
  }
);

// ============================
// 🔥 DELETE IMAGE
// ============================
router.delete(
  "/images/:id",
  verifyToken,
  isSuperAdmin,
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      await prisma.unitImage.delete({
        where: { id }
      });

      res.json({
        message: "Gambar berhasil dihapus"
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Gagal hapus gambar",
        error: err.message
      });
    }
  }
);

export default router;