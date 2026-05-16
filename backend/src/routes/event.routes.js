import express from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import prisma from "../config/prisma.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

// ================= PUBLIC =================
router.get("/public", async (req, res) => {
  const events = await prisma.event.findMany({
    orderBy: { date: "desc" }
  });
  res.json(events);
});

// ================= CREATE =================
router.post(
  "/",
  verifyToken,
  isSuperAdmin,
  upload.single("image"),
  async (req, res) => {
    const { title, description, date, location, type } = req.body;

    const image = `/uploads/events/${req.file.filename}`;

    const event = await prisma.event.create({
      data: {
        title,
        description,
        image,
        date: new Date(date),
        location,
        type
      }
    });

    res.json(event);
  }
);

// ================= DELETE =================
router.delete("/:id", verifyToken, isSuperAdmin, async (req, res) => {
  await prisma.event.delete({
    where: { id: Number(req.params.id) }
  });

  res.json({ message: "Event dihapus" });
});

export default router;