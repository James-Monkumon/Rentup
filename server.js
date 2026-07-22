import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import urlRoutes from "./routes/urlRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import equipmentRoutes from "./routes/equipmentRoutes.js";


dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Static folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/resources", urlRoutes);

app.use("/api/v1/upload", uploadRoutes);

app.use("/api/v1/comments", commentRoutes);

app.use("/api/v1/equipment", equipmentRoutes);


// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

app.listen(port, () => {
    console.log(`RentIt API running on http://localhost:${port}`);
});