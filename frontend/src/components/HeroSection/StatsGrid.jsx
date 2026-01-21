import { motion } from "framer-motion";

const stats = [
    { number: "50K+", label: "Plants Analyzed" },
    { number: "200+", label: "Diseases Detected" },
    { number: "98%", label: "Accuracy Rate" },
    { number: "24/7", label: "Available" },
];

const StatsGrid = () => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 font-inter"
    >
        {stats.map((stat, index) => (
            <motion.div
                key={index}
                whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 10px 30px rgba(16, 185, 129, 0.2)",
                }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative bg-white/70 backdrop-blur-md border border-green-100 
                   rounded-2xl shadow-md p-6 text-center transition-all duration-300
                   hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50"
            >
                <div className="text-4xl font-extrabold text-transparent bg-clip-text 
                        bg-gradient-to-r from-green-600 to-emerald-500 mb-2">
                    {stat.number}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>

                {/* Subtle glowing ring effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.25, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 rounded-2xl bg-green-400 blur-3xl -z-10"
                />
            </motion.div>
        ))}
    </motion.div>
);

export default StatsGrid;
