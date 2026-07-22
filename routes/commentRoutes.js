import express from "express";

import {
    createComment,
    getComments
} from "../controllers/commentController.js";

import {
    authenticateJWT
} from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticateJWT, createComment);

router.get("/:postId", getComments);

export default router;