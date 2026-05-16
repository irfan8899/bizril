import prisma from "../config/prisma.js";

//////////////////////////////////////////////////
// 🔧 HELPER VALIDASI DISKON
//////////////////////////////////////////////////
const sanitizeDiscount = ({ discountType, discountValue, isDiscountActive }) => {
  let type = discountType || null;
  let value = discountValue ? Number(discountValue) : null;
  let active = isDiscountActive ?? false;

  if (!active) {
    return {
      discountType: null,
      discountValue: null,
      isDiscountActive: false
    };
  }

  if (!type || !value) {
    throw new Error("Diskon aktif tapi data tidak lengkap");
  }

  if (type === "PERCENT" && value > 100) {
    throw new Error("Diskon persen tidak boleh > 100%");
  }

  if (value < 0) {
    throw new Error("Diskon tidak boleh negatif");
  }

  return {
    discountType: type,
    discountValue: value,
    isDiscountActive: true
  };
};

//////////////////////////////////////////////////
// ✅ GET UNITS (ADMIN)
//////////////////////////////////////////////////
export const getUnits = async (req, res) => {
  try {
    const units = await prisma.unit.findMany({
      include: {
        service: true,
        images: true
      },
      orderBy: { id: "desc" }
    });

    res.json(units);
  } catch (err) {
    console.error("GET UNITS ERROR:", err);
    res.status(500).json({
      message: "Gagal mengambil unit",
      error: err.message
    });
  }
};

//////////////////////////////////////////////////
// ✅ GET UNITS PUBLIC
//////////////////////////////////////////////////
export const getUnitsPublic = async (req, res) => {
  try {
    const { serviceId } = req.query;

    const units = await prisma.unit.findMany({
      where: serviceId
        ? { serviceId: Number(serviceId) }
        : {},
      include: {
        service: true,
        images: true
      }
    });

    res.json(units);
  } catch (err) {
    console.error("GET UNITS PUBLIC ERROR:", err);
    res.status(500).json({
      message: "Gagal mengambil unit public",
      error: err.message
    });
  }
};

//////////////////////////////////////////////////
// ✅ CREATE UNIT
//////////////////////////////////////////////////
export const createUnit = async (req, res) => {
  try {
    const {
      serviceId,
      name,
      description,
      price,
      capacity,
      discountType,
      discountValue,
      isDiscountActive
    } = req.body;

    if (!serviceId || !name || !price) {
      return res.status(400).json({
        message: "Service, nama unit, dan harga wajib diisi"
      });
    }

    const discount = sanitizeDiscount({
      discountType,
      discountValue,
      isDiscountActive
    });

    const unit = await prisma.unit.create({
      data: {
        serviceId: Number(serviceId),
        name,
        description: description || null,
        price: Number(price),
        capacity: capacity ? Number(capacity) : null,
        ...discount
      }
    });

    res.status(201).json({
      message: "Unit berhasil ditambahkan",
      data: unit
    });

  } catch (err) {
    console.error("CREATE UNIT ERROR:", err);
    res.status(500).json({
      message: err.message || "Gagal tambah unit"
    });
  }
};

//////////////////////////////////////////////////
// ✅ UPDATE UNIT
//////////////////////////////////////////////////
export const updateUnit = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      serviceId,
      name,
      description,
      price,
      capacity,
      discountType,
      discountValue,
      isDiscountActive
    } = req.body;

    const unit = await prisma.unit.findUnique({
      where: { id }
    });

    if (!unit) {
      return res.status(404).json({
        message: "Unit tidak ditemukan"
      });
    }

    let discountUpdate = {};

    if (
      discountType !== undefined ||
      discountValue !== undefined ||
      isDiscountActive !== undefined
    ) {
      discountUpdate = sanitizeDiscount({
        discountType,
        discountValue,
        isDiscountActive
      });
    }

    const updated = await prisma.unit.update({
      where: { id },
      data: {
        serviceId: serviceId ? Number(serviceId) : unit.serviceId,
        name: name ?? unit.name,
        description: description !== undefined ? description : unit.description,
        price: price ? Number(price) : unit.price,
        capacity: capacity !== undefined ? (capacity ? Number(capacity) : null) : unit.capacity,
        ...discountUpdate
      }
    });

    res.json({
      message: "Unit berhasil diupdate",
      data: updated
    });

  } catch (err) {
    console.error("UPDATE UNIT ERROR:", err);
    res.status(500).json({
      message: err.message || "Gagal update unit"
    });
  }
};

//////////////////////////////////////////////////
// ✅ DELETE UNIT (DENGAN CEK BOOKING)
//////////////////////////////////////////////////
export const deleteUnit = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Cek apakah unit ada
    const unit = await prisma.unit.findUnique({
      where: { id },
      include: {
        bookings: {
          where: {
            status: { notIn: ["CANCELLED", "EXPIRED"] }
          }
        },
        images: true
      }
    });

    if (!unit) {
      return res.status(404).json({
        message: "Unit tidak ditemukan"
      });
    }

    // Cek apakah ada booking aktif
    if (unit.bookings.length > 0) {
      return res.status(400).json({
        message: "Tidak dapat menghapus unit karena masih memiliki booking aktif. Batalkan booking terlebih dahulu."
      });
    }

    // Hapus images terlebih dahulu
    if (unit.images.length > 0) {
      await prisma.unitImage.deleteMany({
        where: { unitId: id }
      });
    }

    // Hapus unit
    await prisma.unit.delete({
      where: { id }
    });

    res.json({
      message: "Unit berhasil dihapus"
    });

  } catch (err) {
    console.error("DELETE UNIT ERROR:", err);
    res.status(500).json({
      message: "Gagal hapus unit",
      error: err.message
    });
  }
};

//////////////////////////////////////////////////
// ✅ TOGGLE UNIT STATUS (BARU)
//////////////////////////////////////////////////
export const toggleUnitStatus = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const validStatuses = ["AVAILABLE", "MAINTENANCE", "BOOKED", "UNAVAILABLE"];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Status tidak valid. Gunakan: AVAILABLE, MAINTENANCE, BOOKED, UNAVAILABLE"
      });
    }

    const unit = await prisma.unit.findUnique({
      where: { id }
    });

    if (!unit) {
      return res.status(404).json({
        message: "Unit tidak ditemukan"
      });
    }

    const updated = await prisma.unit.update({
      where: { id },
      data: { status }
    });

    res.json({
      message: `Status unit berhasil diubah menjadi ${status}`,
      data: updated
    });

  } catch (err) {
    console.error("TOGGLE UNIT STATUS ERROR:", err);
    res.status(500).json({
      message: "Gagal mengubah status unit",
      error: err.message
    });
  }
};