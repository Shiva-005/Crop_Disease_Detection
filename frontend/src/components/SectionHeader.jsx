import { motion } from "framer-motion";

const SectionHeader = ({ title, subtitle }) => (
    <motion.div
        className="text-center mb-16 font-inter"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
    >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-linear-to-r from-green-900 to-emerald-800 text-transparent bg-clip-text">
            {title}
        </h2>

        {subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {subtitle}
            </p>
        )}

        {/* Decorative underline effect */}
        <div className="mt-4 w-24 h-1 bg-linear-to-r from-green-500 to-emerald-400 mx-auto rounded-full shadow-sm"></div>
    </motion.div>
);

export default SectionHeader;
