import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import StatsGrid from "./StatsGrid";

const HeroSection = ({ scrollToSection }) => {
    return (
        <section
            id="home"
            className="relative pt-28 pb-20 px-6 font-inter text-center"
        >

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="max-w-5xl mx-auto relative z-10"
            >
                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-green-700 mb-5 leading-tight"
                >
                    🌿 Protect Your{" "}
                    <motion.span
                        animate={{ y: [0, -6, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="inline-block text-transparent bg-clip-text bg-linear-to-r from-green-700 to-emerald-500"
                    >
                        Plants
                    </motion.span>
                </motion.h1>

                {/* Subtitle */}
                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6"
                >
                    Disease Detection & Plant Protection
                </motion.h2>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
                >
                    Upload a leaf image and get instant AI diagnosis — identify the disease,
                    find the cause, and get effective treatments to save your crops with precision.
                </motion.p>

                {/* CTA Button */}
                <motion.button
                    onClick={() => scrollToSection("upload")}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                    className="bg-linear-to-r from-green-600 to-emerald-500 text-white px-10 py-4 rounded-full 
                     text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 
                     inline-flex items-center space-x-2 hover:from-green-700 hover:to-emerald-600"
                >
                    <span>Start Diagnosis</span>
                    <ChevronRight className="w-5 h-5 animate-pulse" />
                </motion.button>
            </motion.div>

            {/* Stats Section */}
            {/* <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="mt-16"
            >
                <Statlinear
            </motion.div> */}
        </section>
    );
};

export default HeroSection;
