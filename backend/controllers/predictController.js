import { getPrediction } from "../services/predictService.js";

export const predictDisease = async (req, res) => {
    try {
        const result = await getPrediction(req.file);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Prediction failed" });
    }
};
