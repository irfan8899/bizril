import multer from "multer";
import fs from "fs";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads/units";

    if (req.originalUrl.includes("/services")) {
      folder = "uploads/services";
    }

    if (req.originalUrl.includes("/events")) {
      folder = "uploads/events";
    }

    // 🔥 AUTO CREATE FOLDER
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    cb(null, folder);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

export const upload = multer({ storage });