import express from "express";
import prisma from "../config/prisma.js";

import {
  getServicesPublic,
  getAllServices,
  createService,
  updateService,
  deleteService,
  toggleService
} from "../controllers/service.controller.js";

import { verifyToken } from "../middlewares/verifyToken.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

// PUBLIC
router.get("/public", getServicesPublic);

// ADMIN
router.get("/", verifyToken, getAllServices);

// CRUD
router.post("/", verifyToken, isSuperAdmin, createService);
router.put("/:id", verifyToken, isSuperAdmin, updateService);
router.delete("/:id", verifyToken, isSuperAdmin, deleteService);
router.patch("/:id/toggle", verifyToken, isSuperAdmin, toggleService);

// UPLOAD IMAGE
router.post(
  "/:id/image",
  verifyToken,
  isSuperAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      if (!req.file) {
        return res.status(400).json({ message: "Upload gambar dulu" });
      }

      const imageUrl = `/uploads/services/${req.file.filename}`;

      const updated = await prisma.service.update({
        where: { id },
        data: { image: imageUrl }
      });

      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

export default router;