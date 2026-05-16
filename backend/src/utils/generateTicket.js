import QRCode from "qrcode";
import fs from "fs";
import path from "path";

// ===============================
// ✅ GENERATE QR CODE
// ===============================
export const generateQR = async (booking) => {
  try {
    // pastikan folder uploads ada
    const dir = path.resolve("uploads");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const filename = `qr-${booking.id}.png`;
    const filePath = path.join(dir, filename);

    // generate QR
    await QRCode.toFile(filePath, booking.bookingCode);

    // 🔥 RETURN URL (INI YANG PENTING)
    return `/uploads/${filename}`;

  } catch (err) {
    console.error("QR GENERATE ERROR:", err);
    throw err;
  }
};