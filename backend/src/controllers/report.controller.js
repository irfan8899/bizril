import prisma from "../config/prisma.js";
import ExcelJS from "exceljs";

//////////////////////////////////////////////////
// ✅ DASHBOARD STATS
//////////////////////////////////////////////////
export const getDashboardStats = async (req, res) => {
  try {
    const totalBooking = await prisma.booking.count();

    const totalUser = await prisma.user.count();

    const totalUnit = await prisma.unit.count();

    const revenue = await prisma.payment.aggregate({
      _sum: {
        amount: true
      },
      where: {
        status: "SUCCESS"
      }
    });

    res.json({
      totalBooking,
      totalUser,
      totalUnit,
      totalRevenue: revenue._sum.amount || 0
    });

  } catch (err) {
    console.error("DASHBOARD ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// ✅ REPORT TRANSAKSI (FULL FILTER)
//////////////////////////////////////////////////
export const getTransactionReport = async (req, res) => {
  try {
    const { startDate, endDate, serviceId, unitId } = req.query;

    const where = {
      status: "SUCCESS"
    };

    // FILTER TANGGAL
    if (startDate && endDate) {
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      };
    }

    // FILTER RELASI
    if (serviceId || unitId) {
      where.booking = {};

      if (unitId) {
        where.booking.unitId = Number(unitId);
      }

      if (serviceId) {
        where.booking.unit = {
          serviceId: Number(serviceId)
        };
      }
    }

    const payments = await prisma.payment.findMany({
      where,
      include: {
        booking: {
          include: {
            unit: {
              include: {
                service: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    const totalDP = payments
      .filter(p => p.type === "DP")
      .reduce((a, b) => a + b.amount, 0);

    const totalFULL = payments
      .filter(p => p.type === "FULL")
      .reduce((a, b) => a + b.amount, 0);

    res.json({
      summary: {
        totalPayment: payments.length,
        totalDP,
        totalFULL,
        totalRevenue: totalDP + totalFULL
      },
      payments
    });

  } catch (err) {
    console.error("REPORT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

//////////////////////////////////////////////////
// ✅ EXPORT EXCEL
//////////////////////////////////////////////////
export const exportTransactionExcel = async (req, res) => {
  try {
    const { startDate, endDate, serviceId, unitId } = req.query;

    const where = {
      status: "SUCCESS"
    };

    if (startDate && endDate) {
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      };
    }

    if (serviceId || unitId) {
      where.booking = {};

      if (unitId) {
        where.booking.unitId = Number(unitId);
      }

      if (serviceId) {
        where.booking.unit = {
          serviceId: Number(serviceId)
        };
      }
    }

    const payments = await prisma.payment.findMany({
      where,
      include: {
        booking: {
          include: {
            unit: {
              include: {
                service: true
              }
            }
          }
        }
      }
    });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Laporan");

    sheet.columns = [
      { header: "Kode", key: "kode", width: 20 },
      { header: "Nama", key: "nama", width: 20 },
      { header: "Layanan", key: "layanan", width: 20 },
      { header: "Unit", key: "unit", width: 20 },
      { header: "Type", key: "type", width: 10 },
      { header: "Jumlah", key: "amount", width: 15 }
    ];

    payments.forEach(p => {
      sheet.addRow({
        kode: p.booking.bookingCode,
        nama: p.booking.namaPemesan,
        layanan: p.booking.unit.service.name,
        unit: p.booking.unit.name,
        type: p.type,
        amount: p.amount
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=laporan.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();

  } catch (err) {
    console.error("EXPORT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};