import multer from "multer";
import path from "path";
import crypto from "crypto";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/documents");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      crypto.randomUUID() + path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const documentFilter = (req, file, cb) => {
  const allowedMimes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ];

  const allowedExts = /pdf|doc|docx|xls|xlsx/;

  const isExtensionValid = allowedExts.test(
    path.extname(file.originalname).toLowerCase()
  );

  const isMimeValid = allowedMimes.includes(file.mimetype);

  if (isExtensionValid && isMimeValid) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only PDF, DOC, DOCX, XLS and XLSX files are allowed."
      )
    );
  }
};

const upload = multer({
  storage,
  fileFilter: documentFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default upload;