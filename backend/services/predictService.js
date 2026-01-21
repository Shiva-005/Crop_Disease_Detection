import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import dotenv from "dotenv";
dotenv.config();

export const getPrediction = async (file) => {
    const formData = new FormData();
    formData.append("image", fs.createReadStream(file.path));

    const res = await axios.post(process.env.PYTHON_API, formData, {
        headers: formData.getHeaders(),
    });

    fs.unlinkSync(file.path); // cleanup
    return res.data;
};
