import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import predictRoutes from "./routes/predictRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("✅ Express server is running");
});

app.use("/api", predictRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
