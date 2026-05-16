import prisma from "../config/prisma.js";
import snap from "../config/midtrans.js";
import { generateQR } from "../utils/generateTicket.js";
import { generateInvoice } from "../utils/generateInvoice.js";

// WhatsApp service
let sendWhatsApp = async () => {};
try {
  const whatsapp = await import("../services/whatsapp.service.js");
  sendWhatsApp = whatsapp.sendWhatsApp;
} catch (e) {
  console.log("WhatsApp service not available");
}

// Email service (untuk notifikasi email)
let sendEmail = async () => {};
try {
  const emailService = await import("../services/email.service.js");
  sendEmail = emailService.sendEmail;
} catch (e) {
  console.log("Email service not available");
}

let ioInstance = null;
export const setIo = (io) => { ioInstance = io; };

// ================= NOTIFICATION TEMPLATES =================
const formatRupiah = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount || 0);
};

const sendPaymentSuccessNotification = async (booking, paymentType, newStatus) => {
  const isDP = paymentType === "DP";
  const bookingDate = new Date(booking.bookingDate).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  
  // WhatsApp Message Template
  const waMessage = isDP 
    ? `🎉 *PEMBAYARAN DP BERHASIL!*\n\n` +
      `Halo *${booking.namaPemesan}*,\n\n` +
      `Pembayaran DP Anda telah kami terima. Booking Anda sekarang dalam status *CONFIRMED*!\n\n` +
      `📋 *Detail Booking:*\n` +
      `• Kode Booking: *${booking.bookingCode}*\n` +
      `• Venue: ${booking.unit?.name}\n` +
      `• Tanggal: ${bookingDate}\n` +
      `${booking.timeSlot ? `• Waktu: ${booking.timeSlot.startTime} - ${booking.timeSlot.endTime}\n` : ''}` +
      `• DP Dibayar: ${formatRupiah(booking.dpAmount)}\n` +
      `• Sisa Pembayaran: ${formatRupiah(booking.remainingAmount)}\n\n` +
      `💡 *Informasi Penting:*\n` +
      `• Sisa pembayaran harus dilunasi maksimal 4 hari sebelum acara\n` +
      `• Jika tidak dilunasi, DP akan hangus\n\n` +
      `🔗 *Akses Tiket:* ${process.env.FRONTEND_URL}/ticket/${booking.id}\n\n` +
      `Terima kasih telah menggunakan layanan BizRIL! ✨`
    : `✅ *PEMBAYARAN LUNAS BERHASIL!*\n\n` +
      `Halo *${booking.namaPemesan}*,\n\n` +
      `Pembayaran penuh Anda telah kami terima. Booking Anda sudah *KONFIRMASI*!\n\n` +
      `📋 *Detail Booking:*\n` +
      `• Kode Booking: *${booking.bookingCode}*\n` +
      `• Venue: ${booking.unit?.name}\n` +
      `• Tanggal: ${bookingDate}\n` +
      `${booking.timeSlot ? `• Waktu: ${booking.timeSlot.startTime} - ${booking.timeSlot.endTime}\n` : ''}` +
      `• Total Dibayar: ${formatRupiah(booking.totalPrice)}\n\n` +
      `📱 *Tunjukkan QR Code saat check-in*\n\n` +
      `🔗 *Akses Tiket:* ${process.env.FRONTEND_URL}/ticket/${booking.id}\n\n` +
      `Terima kasih telah menggunakan layanan BizRIL! ✨`;

  // Email HTML Template
  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; padding: 20px; background: linear-gradient(135deg, #D4AF37 0%, #C59B27 100%); border-radius: 10px 10px 0 0; }
        .header h1 { color: #000; margin: 0; font-size: 24px; }
        .content { background: #fff; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .booking-code { background: #f5f5f5; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0; }
        .booking-code h2 { color: #D4AF37; margin: 0; font-size: 20px; }
        .detail-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .detail-table td { padding: 10px; border-bottom: 1px solid #eee; }
        .detail-table td:first-child { font-weight: bold; width: 40%; }
        .amount { font-size: 24px; color: #D4AF37; font-weight: bold; text-align: center; margin: 20px 0; }
        .button { display: inline-block; background: #D4AF37; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; font-size: 12px; color: #999; border-top: 1px solid #eee; margin-top: 20px; }
        .status-badge { display: inline-block; padding: 5px 12px; background: #4CAF50; color: white; border-radius: 20px; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✨ BizRIL ✨</h1>
          <p style="color: #000; margin: 5px 0 0;">Platform Booking Premium</p>
        </div>
        <div class="content">
          <h2>Halo ${booking.namaPemesan}! 👋</h2>
          <p>Pembayaran Anda telah berhasil kami terima. Berikut detail booking Anda:</p>
          
          <div class="booking-code">
            <p style="margin: 0; color: #666;">Kode Booking</p>
            <h2 style="margin: 5px 0 0;">${booking.bookingCode}</h2>
          </div>
          
          <table class="detail-table">
            <tr><td>Status</td><td><span class="status-badge">${newStatus === "CONFIRMED" ? "Confirmed ✅" : "Partial Paid 💰"}</span></td></tr>
            <tr><td>Venue</td><td>${booking.unit?.name}</td></tr>
            <tr><td>Tanggal</td><td>${bookingDate}</td></tr>
            ${booking.timeSlot ? `<tr><td>Waktu</td><td>${booking.timeSlot.startTime} - ${booking.timeSlot.endTime}</td></tr>` : ''}
            <tr><td>Total</td><td>${formatRupiah(booking.totalPrice)}</td></tr>
            ${isDP ? `<tr><td>DP Dibayar</td><td>${formatRupiah(booking.dpAmount)}</td></tr>` : ''}
            ${isDP && booking.remainingAmount > 0 ? `<tr><td>Sisa Pembayaran</td><td>${formatRupiah(booking.remainingAmount)}</td></tr>` : ''}
          </table>
          
          ${isDP ? `
          <div style="background: #FFF3E0; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #FF9800;">
            <p style="margin: 0; color: #E65100;">⚠️ <strong>Informasi Penting:</strong></p>
            <p style="margin: 5px 0 0; font-size: 14px;">Sisa pembayaran harus dilunasi maksimal 4 hari sebelum acara. Jika tidak, DP akan hangus.</p>
          </div>
          ` : ''}
          
          <div class="amount">
            ${isDP ? `DP: ${formatRupiah(booking.dpAmount)}` : `Total: ${formatRupiah(booking.totalPrice)}`}
          </div>
          
          <div style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/ticket/${booking.id}" class="button">📱 Lihat Tiket Saya</a>
          </div>
          
          <p style="margin-top: 20px; font-size: 14px; color: #666;">
            Simpan QR Code tiket Anda untuk ditunjukkan saat check-in.
          </p>
        </div>
        <div class="footer">
          <p>&copy; 2024 BizRIL - Business Platform. All rights reserved.</p>
          <p>Need help? Contact us: support@bizril.com | (0721) 1234567</p>
        </div>
      </div>
    </body>
    </html>
  `;

  // Kirim WhatsApp
  try {
    await sendWhatsApp(booking.phone, waMessage);
    console.log("✅ WhatsApp notification sent to:", booking.phone);
  } catch (waError) {
    console.log("❌ WhatsApp notification failed:", waError.message);
  }

  // Kirim Email
  try {
    await sendEmail({
      to: booking.email,
      subject: isDP 
        ? `✅ Pembayaran DP Berhasil - ${booking.bookingCode} - BizRIL` 
        : `🎉 Pembayaran Berhasil - ${booking.bookingCode} - BizRIL`,
      html: emailHtml
    });
    console.log("✅ Email notification sent to:", booking.email);
  } catch (emailError) {
    console.log("❌ Email notification failed:", emailError.message);
  }

  // Kirim notifikasi ke Admin via Socket
  if (ioInstance) {
    ioInstance.emit("adminNotification", {
      type: "payment_success",
      title: isDP ? "Pembayaran DP Baru" : "Pembayaran Lunas",
      message: `${booking.namaPemesan} telah melakukan pembayaran ${isDP ? "DP" : "lunas"} untuk venue ${booking.unit?.name}`,
      bookingId: booking.id,
      amount: isDP ? booking.dpAmount : booking.totalPrice,
      timestamp: new Date().toISOString()
    });
  }
};

// ================= CREATE PAYMENT =================
export const createPayment = async (req, res) => {
  try {
    const { bookingId, type } = req.body;

    if (!bookingId || !type) {
      return res.status(400).json({ message: "bookingId dan type wajib diisi" });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: Number(bookingId) },
      include: { unit: true }
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking tidak ditemukan" });
    }

    if (booking.status === "CANCELLED") {
      return res.status(400).json({ message: "Booking sudah dibatalkan" });
    }

    let amount = type === "DP"
      ? booking.dpAmount
      : booking.remainingAmount || booking.totalPrice;

    if (amount <= 0) {
      return res.status(400).json({ message: "Jumlah pembayaran tidak valid" });
    }

    const orderId = `ORDER-${booking.id}-${Date.now()}`;

    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: orderId,
        gross_amount: amount
      },
      customer_details: {
        first_name: booking.namaPemesan,
        email: booking.email,
        phone: booking.phone
      },
      callbacks: {
        finish: `${process.env.FRONTEND_URL}/payment-success?bookingId=${booking.id}`,
        error: `${process.env.FRONTEND_URL}/payment-error?bookingId=${booking.id}`
      }
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        type,
        amount,
        transactionId: orderId,
        status: "PENDING"
      }
    });

    res.json({ 
      redirect_url: transaction.redirect_url,
      message: `Silakan lanjutkan pembayaran ${type === "DP" ? "DP" : "lunas"} sebesar ${formatRupiah(amount)}`
    });

  } catch (err) {
    console.error("CREATE PAYMENT ERROR:", err);
    res.status(500).json({ message: "Gagal create payment" });
  }
};

// ================= WEBHOOK =================
export const midtransWebhook = async (req, res) => {
  try {
    console.log("📢 WEBHOOK RECEIVED:", {
      order_id: req.body.order_id,
      transaction_status: req.body.transaction_status,
      payment_type: req.body.payment_type
    });

    const { order_id, transaction_status, payment_type, fraud_status } = req.body;
    const bookingId = order_id.split("-")[1];

    const booking = await prisma.booking.findUnique({
      where: { id: Number(bookingId) },
      include: {
        unit: {
          include: {
            service: true,
            images: true
          }
        },
        payments: true,
        timeSlot: true
      }
    });

    if (!booking) {
      console.log("❌ Booking not found:", bookingId);
      return res.status(404).json({ message: "Booking not found" });
    }

    const payment = await prisma.payment.findFirst({
      where: { bookingId: booking.id },
      orderBy: { createdAt: "desc" }
    });

    if (!payment) {
      console.log("❌ Payment not found for booking:", booking.id);
      return res.status(404).json({ message: "Payment not found" });
    }

    let paymentStatus = "PENDING";
    let newStatus = payment.type === "DP" ? "PARTIAL_PAID" : "PAID";
    let needGenerateInvoice = false;

    if (transaction_status === "settlement" || transaction_status === "capture") {
      paymentStatus = "SUCCESS";
      needGenerateInvoice = true;
    } else if (transaction_status === "deny" || transaction_status === "cancel" || transaction_status === "expire") {
      paymentStatus = "FAILED";
      newStatus = "CANCELLED";
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: paymentStatus,
        method: payment_type
      }
    });

    if (paymentStatus === "SUCCESS") {
      let qr = booking.qrCode;
      let invoice = booking.invoice;

      if (payment.type === "FULL") {
        qr = await generateQR(booking);
        invoice = await generateInvoice(booking);
        await prisma.unit.update({
          where: { id: booking.unitId },
          data: { status: "BOOKED" }
        });
        newStatus = "CONFIRMED";
      } else if (payment.type === "DP") {
        newStatus = "PARTIAL_PAID";
      }

      await prisma.booking.update({
        where: { id: booking.id },
        data: {
          status: newStatus,
          qrCode: qr,
          invoice
        }
      });

      // 🔥 SEND NOTIFICATIONS (WAIT FOR COMPLETION)
      await sendPaymentSuccessNotification(booking, payment.type, newStatus);

      // 🔥 SEND SOCKET EVENT
      if (ioInstance) {
        ioInstance.emit("paymentSuccess", {
          bookingId: booking.id,
          unitId: booking.unitId,
          status: newStatus,
          amount: payment.amount,
          type: payment.type
        });
      }

      console.log(`✅ Payment processed successfully for booking ${booking.bookingCode}`);
    }

    res.sendStatus(200);

  } catch (err) {
    console.error("❌ WEBHOOK ERROR:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ================= GET ALL PAYMENTS =================
export const getAllPayments = async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        booking: {
          include: {
            unit: true,
            user: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(payments);
  } catch (err) {
    console.error("GET PAYMENTS ERROR:", err);
    res.status(500).json({ message: "Gagal ambil data payment" });
  }
};

// ================= GET PAYMENT BY BOOKING ID =================
export const getPaymentByBookingId = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    const payments = await prisma.payment.findMany({
      where: { bookingId: Number(bookingId) },
      orderBy: { createdAt: "desc" }
    });

    res.json(payments);
  } catch (err) {
    console.error("GET PAYMENT BY BOOKING ERROR:", err);
    res.status(500).json({ message: "Gagal ambil data payment" });
  }
};