import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generateInvoice = async (booking) => {
  try {
    console.log("📄 Generating invoice for booking:", booking.id);
    
    // Pastikan unit ada
    let unit = booking.unit;
    
    if (!unit || unit.price === undefined) {
      const prisma = (await import("../config/prisma.js")).default;
      unit = await prisma.unit.findUnique({
        where: { id: booking.unitId },
        include: { service: true, images: true }
      });
    }
    
    const service = unit?.service;
    
    if (!unit) {
      console.error("❌ Unit not found for booking:", booking.id);
      return null;
    }
    
    // Hitung diskon
    let originalPrice = unit.price || 0;
    let discountAmount = 0;
    let finalPrice = unit.price || 0;
    
    if (unit.isDiscountActive && unit.discountValue) {
      if (unit.discountType === "PERCENT") {
        discountAmount = (unit.price * unit.discountValue) / 100;
        finalPrice = unit.price - discountAmount;
      } else {
        discountAmount = unit.discountValue;
        finalPrice = unit.price - discountAmount;
      }
      if (finalPrice < 0) finalPrice = 0;
    }

    // Format tanggal
    const invoiceDate = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const bookingDate = new Date(booking.bookingDate).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const formatRupiah = (value) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value || 0);
    };

    // Path untuk logo
    const logoPath = path.join(__dirname, "../../uploads/logo.png");
    const logoBase64 = fs.existsSync(logoPath) 
      ? `data:image/png;base64,${fs.readFileSync(logoPath).toString("base64")}`
      : null;

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>INVOICE - ${booking.bookingCode}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Times New Roman', Times, serif; font-size: 12px; background: #fff; padding: 20px; }
    .invoice-container { max-width: 800px; margin: 0 auto; background: white; }
    .letterhead { text-align: center; border-bottom: 3px solid #d4af37; padding-bottom: 15px; margin-bottom: 20px; }
    .logo-title { display: flex; align-items: center; justify-content: center; gap: 15px; margin-bottom: 10px; }
    .logo { width: 70px; height: 70px; object-fit: contain; }
    .title h1 { font-size: 24px; color: #d4af37; margin: 0; letter-spacing: 2px; }
    .title p { font-size: 10px; color: #666; margin-top: 5px; }
    .company-info { margin-top: 8px; font-size: 10px; line-height: 1.3; color: #444; }
    .invoice-title { text-align: center; margin: 20px 0; }
    .invoice-title h2 { font-size: 22px; letter-spacing: 3px; color: #d4af37; border-bottom: 1px solid #d4af37; display: inline-block; padding-bottom: 5px; }
    .header-detail { display: flex; justify-content: space-between; margin-bottom: 25px; padding: 10px; background: #f9f9f9; border-radius: 5px; }
    .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    .invoice-table th { background: #d4af37; color: #000; padding: 10px; text-align: center; border: 1px solid #c59b27; }
    .invoice-table td { padding: 10px; border: 1px solid #ddd; }
    .invoice-table td:first-child, .invoice-table th:first-child { text-align: left; }
    .totals { width: 300px; margin-left: auto; margin-top: 20px; }
    .totals table { width: 100%; border-collapse: collapse; }
    .totals td { padding: 8px; border-bottom: 1px solid #eee; }
    .totals td:last-child { text-align: right; }
    .grand-total { font-weight: bold; font-size: 16px; color: #d4af37; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; font-size: 10px; color: #888; }
    .signature { display: flex; justify-content: space-between; margin-top: 40px; }
    .signature .line { width: 200px; border-top: 1px solid #000; margin-top: 40px; padding-top: 5px; text-align: center; }
    @media print { body { padding: 0; margin: 0; } button { display: none; } }
  </style>
</head>
<body>
  <div class="invoice-container">
    <div class="letterhead">
      <div class="logo-title">
        ${logoBase64 ? `<img src="${logoBase64}" class="logo" alt="Logo BizRIL">` : ''}
        <div class="title">
          <h1>BIZRIL</h1>
          <p>Business Platform</p>
        </div>
      </div>
      <div class="company-info">
        <p>UIN Raden Intan Lampung - UPT Pengembangan Bisnis</p>
        <p>Jl. Endro Suratmin, Sukarame, Bandar Lampung, Lampung 35131</p>
        <p>Telp: (0721) 1234567 | Email: info@bizril.com | Web: www.bizril.com</p>
      </div>
    </div>
    
    <div class="invoice-title">
      <h2>INVOICE</h2>
    </div>
    
    <div class="header-detail">
      <div class="header-left">
        <p><strong>Kepada Yth,</strong></p>
        <p>${booking.namaPemesan || '-'}</p>
        <p>${booking.instansi || '-'}</p>
        <p>${booking.alamat || '-'}</p>
        <p>${booking.phone || '-'}</p>
      </div>
      <div class="header-right">
        <p><strong>No. Invoice:</strong> INV-${booking.bookingCode}</p>
        <p><strong>Tanggal:</strong> ${invoiceDate}</p>
        <p><strong>Kode Booking:</strong> ${booking.bookingCode}</p>
        <p><strong>Status:</strong> ${booking.status === "CONFIRMED" ? "LUNAS" : booking.status}</p>
      </div>
    </div>
    
    <table class="invoice-table">
      <thead><tr><th>Deskripsi</th><th>Detail</th></tr></thead>
      <tbody>
        <tr><td><strong>Venue / Unit</strong></td><td>${unit.name}</td></tr>
        <tr><td><strong>Layanan</strong></td><td>${service?.name || '-'}</td></tr>
        <tr><td><strong>Tanggal Booking</strong></td><td>${bookingDate}</td></tr>
        ${booking.timeSlot ? `<tr><td><strong>Waktu</strong></td><td>${booking.timeSlot.startTime} - ${booking.timeSlot.endTime}</td></tr>` : ''}
        <tr><td><strong>Acara</strong></td><td>${booking.catatanAcara || '-'}</td></tr>
      </tbody>
    </table>
    
    <table class="invoice-table">
      <thead><tr><th>Deskripsi</th><th>Jumlah</th></tr></thead>
      <tbody>
        <tr><td>Harga Sewa ${unit.name}</td><td>${formatRupiah(originalPrice)}</td></tr>
        ${discountAmount > 0 ? `<tr><td>Diskon ${unit.discountType === "PERCENT" ? `(${unit.discountValue}%)` : ''}</td><td style="color: red;">-${formatRupiah(discountAmount)}</td>` : ''}
        <tr><td><strong>Subtotal</strong></td><td><strong>${formatRupiah(finalPrice)}</strong></td></tr>
        <tr><td>DP Dibayar</td><td>${formatRupiah(booking.dpAmount || 0)}</td></tr>
        <tr><td>Sisa Pembayaran</td><td>${formatRupiah(booking.remainingAmount || 0)}</td></tr>
      </tbody>
    </table>
    
    <div class="totals">
      <table>
        <tr><td><strong>Total Tagihan</strong></td><td class="grand-total">${formatRupiah(finalPrice)}</td></tr>
      </table>
    </div>
    
    <div style="margin-top: 20px; padding: 10px; background: #f9f9f9; border-radius: 5px;">
      <p><strong>Catatan:</strong></p>
      <p>• Invoice ini adalah bukti transaksi yang sah.</p>
      <p>• Mohon melakukan pembayaran sesuai dengan ketentuan yang berlaku.</p>
      <p>• Untuk informasi lebih lanjut, hubungi customer service kami.</p>
    </div>
    
    <div class="signature">
      <div><p>Hormat Kami,</p><div class="line"></div><p>BizRIL Management</p></div>
      <div><p>Customer,</p><div class="line"></div><p>${booking.namaPemesan || '_________________'}</p></div>
    </div>
    
    <div class="footer">
      <p>Terima kasih atas kepercayaan Anda menggunakan layanan BizRIL</p>
      <p>Invoice ini digenerate secara otomatis oleh sistem</p>
    </div>
  </div>
</body>
</html>`;

    // Pastikan folder invoices ada
    const invoiceDir = path.join(__dirname, "../../uploads/invoices");
    if (!fs.existsSync(invoiceDir)) {
      fs.mkdirSync(invoiceDir, { recursive: true });
      console.log("📁 Created invoices directory:", invoiceDir);
    }

    const cleanBookingCode = booking.bookingCode.replace(/[^a-zA-Z0-9-]/g, '');
    const filename = `invoice_${cleanBookingCode}.html`;
    const filepath = path.join(invoiceDir, filename);
    
    fs.writeFileSync(filepath, html);
    console.log("✅ Invoice saved to:", filepath);
    
    // Verifikasi file benar-benar tersimpan
    if (fs.existsSync(filepath)) {
      console.log("✅ Invoice file verified!");
      return `/uploads/invoices/${filename}`;
    } else {
      console.error("❌ Invoice file not saved properly!");
      return null;
    }
    
  } catch (error) {
    console.error("❌ Generate invoice error:", error);
    return null;
  }
};