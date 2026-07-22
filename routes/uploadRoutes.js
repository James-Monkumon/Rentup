import express from "express";

import {
    uploadImage,
    uploadDocument
} from "../controllers/uploadController.js";

import { uploadImage as imageUpload } from "../middleware/uploadImage.js";

import { uploadDocument as documentUpload } from "../middleware/uploadDocument.js";

const router = express.Router();

router.post("/image", imageUpload, uploadImage);

router.post("/document", documentUpload, uploadDocument);

export default router;