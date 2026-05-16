import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// GET PUBLIC
export const getServicesPublic = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" }
    });

    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ADMIN
export const getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: "desc" }
    });

    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
export const createService = async (req, res) => {
  try {
    const { name, category, rentType } = req.body;

    const service = await prisma.service.create({
      data: { name, category, rentType }
    });

    res.json({ message: "Berhasil tambah", data: service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
export const updateService = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const updated = await prisma.service.update({
      where: { id },
      data: req.body
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteService = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.service.delete({
      where: { id }
    });

    res.json({ message: "Berhasil hapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// TOGGLE
export const toggleService = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const service = await prisma.service.findUnique({
      where: { id }
    });

    const updated = await prisma.service.update({
      where: { id },
      data: { isActive: !service.isActive }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};