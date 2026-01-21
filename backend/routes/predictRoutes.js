import express from "express";
import multer from "multer";
import axios from "axios";
import FormData from "form-data";
import fs from "fs";

const router = express.Router();


const upload = multer({ dest: "uploads/" });

router.post("/predict", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        const formData = new FormData();
        formData.append("image", fs.createReadStream(req.file.path));

        const response = await axios.post("http://127.0.0.1:5001/predict", formData, {
            headers: formData.getHeaders(),
        });

        fs.unlinkSync(req.file.path);

        res.json(response.data);

    } catch (err) {
        console.error("❌ Error in /api/predict:", err.message);
        res.status(500).json({ error: "Prediction failed", details: err.message });
    }
});

export default router;
