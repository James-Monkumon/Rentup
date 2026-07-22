import express from "express";

import {
    createUrl,
    getAllUrls
} from "../controllers/urlController.js";

const router = express.Router();

router.post("/", createUrl);

router.get("/", getAllUrls);

export default router;