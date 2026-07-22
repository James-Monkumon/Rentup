import multer from "multer";
import path from "path";
import crypto from "crypto";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/images");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      crypto.randomUUID() + path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const imageFilter = (req, file, cb) => {
  const allowedMimes = ["image/jpeg", "image/png"];
  const allowedExts = /jpeg|jpg|png/;

  const isExtensionValid = allowedExts.test(
    path.extname(file.originalname).toLowerCase()
  );

  const isMimeValid = allowedMimes.includes(file.mimetype);

  if (isExtensionValid && isMimeValid) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only JPG, JPEG and PNG images are allowed."
      )
    );
  }
};

const upload = multer({
  storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default upload;