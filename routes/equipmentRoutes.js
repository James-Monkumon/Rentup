import express from "express";

import {
    createEquipment,
    getAllEquipment,
    getMyEquipment,
    getEquipmentById,
    updateEquipment,
    deleteEquipment
} from "../controllers/equipmentController.js";

import {
    authenticateJWT
} from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticateJWT, createEquipment);

router.get("/", getAllEquipment);

router.get("/my", authenticateJWT, getMyEquipment);

router.get("/:id", getEquipmentById);

router.patch("/:id", authenticateJWT, updateEquipment);

router.delete("/:id", authenticateJWT, deleteEquipment);

export default router;