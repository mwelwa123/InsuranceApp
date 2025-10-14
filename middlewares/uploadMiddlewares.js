import fs from "fs";
import multer from "multer";
import path from "path";

// Ensure uploads folder exists
const uploadFolder = "server/uploads";
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}

// Set up file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadFolder); // ✅ first param null = no error
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // unique file name
  },
});

// File filter (optional - only allow images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only JPEG and PNG allowed!"), false);
  }
};

// Initialize upload middleware
const upload = multer({ storage: storage, fileFilter: fileFilter });

export default upload;
