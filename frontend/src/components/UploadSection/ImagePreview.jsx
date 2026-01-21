import { motion } from "framer-motion";
import { Loader2, ChevronRight } from "lucide-react";

const ImagePreview = ({ preview, handleAnalyze, analyzing, handleImageChange }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
        {/* Image Display with Top-to-Bottom Scan Animation */}
        <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-2xl shadow-2xl border-2 border-emerald-100">
            <img
                src={preview}
                alt="Plant Leaf Preview"
                className={`max-h-128 w-full object-contain transition-all duration-500 bg-linear-to-br from-gray-50 to-emerald-50/30 ${analyzing ? "opacity-40 blur-[2px]" : "opacity-100"
                    }`}
            />

            {/* Top-to-Bottom Scanning Animation */}
            {analyzing && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Main Scanning Line - Bright & Prominent */}
                    <motion.div
                        className="absolute left-0 right-0 h-1.5 bg-linear-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_25px_8px_rgba(16,185,129,0.9)]"
                        initial={{ top: "-2%" }}
                        animate={{ top: "102%" }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    {/* Secondary Scanning Line 1 */}
                    <motion.div
                        className="absolute left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-emerald-300 to-transparent opacity-70 shadow-[0_0_15px_4px_rgba(16,185,129,0.6)]"
                        initial={{ top: "-2%" }}
                        animate={{ top: "102%" }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "linear",
                            delay: 0.3,
                        }}
                    />

                    {/* Secondary Scanning Line 2 */}
                    <motion.div
                        className="absolute left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-emerald-200 to-transparent opacity-50 shadow-[0_0_10px_3px_rgba(16,185,129,0.4)]"
                        initial={{ top: "-2%" }}
                        animate={{ top: "102%" }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "linear",
                            delay: 0.6,
                        }}
                    />

                    {/* Glow Effect Following Main Line */}
                    <motion.div
                        className="absolute left-0 right-0 h-40 bg-linear-to-b from-emerald-400/25 via-emerald-300/15 to-transparent blur-2xl"
                        initial={{ top: "-10rem" }}
                        animate={{ top: "100%" }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    {/* Grid Pattern Overlay for Tech Feel */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />

                    {/* Status Text Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-900/5 backdrop-blur-[1px]">
                        <motion.div
                            className="bg-gray-900/95 px-8 py-4 rounded-2xl border-2 border-emerald-400/60 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                        >
                            <motion.p
                                className="text-white text-lg font-semibold tracking-wider flex items-center gap-3"
                                style={{ fontFamily: 'SF Mono, Monaco, Consolas, Courier, monospace', fontWeight: 600, letterSpacing: '0.1em' }}
                                animate={{ opacity: [1, 0.7, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
                                <span className="text-emerald-400">ANALYZING</span>
                                <span>PLANT</span>
                            </motion.p>
                        </motion.div>
                    </div>

                    {/* Corner Scan Indicators */}
                    <motion.div
                        className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-emerald-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    />
                    <motion.div
                        className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-emerald-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                    />
                    <motion.div
                        className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-emerald-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                    />
                    <motion.div
                        className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-emerald-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1.1 }}
                    />
                </div>
            )}
        </div>

        {/* Action Buttons */}
        <motion.div
            className="flex flex-wrap gap-5 justify-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
            {/* Analyze Button */}
            <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className={`flex items-center gap-3 px-12 py-4 rounded-2xl text-white font-semibold transition-all duration-300 shadow-xl ${analyzing
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 hover:scale-[1.03] hover:shadow-2xl"
                    }`}
                style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600, fontSize: '1rem' }}
            >
                {analyzing ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Analyzing...</span>
                    </>
                ) : (
                    <>
                        <span>Analyze Plant</span>
                        <ChevronRight className="w-5 h-5" />
                    </>
                )}
            </button>

            {/* Change Image Button */}
            <label
                className="cursor-pointer bg-white text-gray-700 px-12 py-4 rounded-2xl hover:bg-gray-50 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-emerald-200 flex items-center"
                style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600, fontSize: '1rem' }}
            >
                Change Image
                <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                />
            </label>
        </motion.div>
    </motion.div>
);

export default ImagePreview;