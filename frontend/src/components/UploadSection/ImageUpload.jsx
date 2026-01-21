import { useState, useRef } from "react";
import { Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImagePreview from "./ImagePreview";
import ResultDisplay from "./ResultDisplay";

const ImageUpload = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith("image/")) {
            setSelectedImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith("image/")) {
            setSelectedImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return alert("Please select an image!");
        setAnalyzing(true);

        const formData = new FormData();
        formData.append("image", selectedImage);

        try {
            const res = await fetch("http://localhost:5000/api/predict", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            alert("Error predicting disease!");
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <motion.div
            className="w-full max-w-4xl relative overflow-hidden"
            style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
        >

            <AnimatePresence mode="wait">
                {!preview ? (
                    <UploadPrompt
                        key="upload"
                        handleImageChange={handleImageChange}
                        isDragging={isDragging}
                        setIsDragging={setIsDragging}
                        handleDrop={handleDrop}
                        fileInputRef={fileInputRef}
                    />
                ) : (
                    <ImagePreview
                        key="preview"
                        preview={preview}
                        handleImageChange={handleImageChange}
                        handleAnalyze={handleAnalyze}
                        analyzing={analyzing}
                    />
                )}
            </AnimatePresence>

            {result && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mt-10 pt-8"
                >
                    <ResultDisplay result={result} />
                </motion.div>
            )}
        </motion.div>
    );
};

const UploadPrompt = ({
    handleImageChange,
    isDragging,
    setIsDragging,
    handleDrop,
    fileInputRef,
}) => (
    <motion.div
        onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-500 ${isDragging
                ? "bg-emerald-900 border-emerald-400 shadow-lg"
            : "bg-gray-300 border-gray-300 hover:border-emerald-300"
            }`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
        <Upload className="w-20 h-20 text-emerald-500 mx-auto mb-5 animate-pulse" />
        <p
            className="text-gray-700 mb-6 text-lg font-medium"
            style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 500 }}
        >
            {isDragging
                ? "Drop your image here..."
                : "Drag & drop your plant image here"}
        </p>
        <p
            className="text-gray-500 text-sm mb-6"
            style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 400 }}
        >
            or
        </p>
        <button
            onClick={() => fileInputRef.current.click()}
            className="bg-emerald-600 text-white px-10 py-3.5 rounded-full font-semibold hover:bg-emerald-700 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600 }}
        >
            Browse Files
        </button>
        <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
            ref={fileInputRef}
        />
    </motion.div>
);

export default ImageUpload;