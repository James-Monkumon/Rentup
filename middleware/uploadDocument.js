import upload from "../config/multerDocument.js";

export const uploadDocument = upload.single("document");