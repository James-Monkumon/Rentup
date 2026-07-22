import upload from "../config/multerImage.js";

export const uploadImage = upload.single("image");