import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/payments");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `payment-${Date.now()}${ext}`);
  }
});

// 🔥 INI YANG PENTING
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 🔥 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("File harus JPG / PNG"));
    }
    cb(null, true);
  }
});



export default upload;