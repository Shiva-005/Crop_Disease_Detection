import { motion } from "framer-motion";
import { Camera, Search, Shield, BookOpen } from "lucide-react";
import SectionHeader from "../SectionHeader";

const features = [
    {
        icon: <Camera className="w-10 h-10 text-green-600" />,
        title: "Instant Detection",
        description:
            "Upload a leaf photo and get an instant AI-powered diagnosis within seconds.",
    },
    {
        icon: <Search className="w-10 h-10 text-green-600" />,
        title: "Accurate Analysis",
        description:
            "Our ML model is trained on thousands of samples for highly accurate disease detection.",
    },
    {
        icon: <Shield className="w-10 h-10 text-green-600" />,
        title: "Treatment Solutions",
        description:
            "Get reliable treatment plans and preventive measures for each diagnosed disease.",
    },
    {
        icon: <BookOpen className="w-10 h-10 text-green-600" />,
        title: "Disease Database",
        description:
            "Access a rich knowledge base covering causes, symptoms, and organic solutions.",
    },
];

// Parent container animation — fade in + slight scale
const sectionVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: "easeOut" },
    },
};

// Card animation — staggered entrance for smooth transition
const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
            ease: "easeOut",
        },
    }),
};

const FeaturesSection = () => (
    <motion.section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 font-inter"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
    >
        <div className="max-w-7xl mx-auto text-center">
            <SectionHeader
                title="Why Choose PlantCare AI?"
                subtitle="Empowering farmers and gardeners with advanced AI solutions"
            />

            {/* Cards with flex layout */}
            <div className="flex flex-wrap justify-center gap-8 mt-16">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        className="flex flex-col items-center text-center bg-white p-8 rounded-2xl shadow-lg border border-green-100 hover:border-green-300 hover:shadow-2xl hover:scale-[1.05] transition-all duration-500 ease-out w-full sm:w-[45%] lg:w-[22%]"
                        custom={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={cardVariants}
                    >
                        <div className="p-4 bg-green-100 rounded-full mb-5 flex items-center justify-center shadow-inner">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            {feature.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.section>
);

export default FeaturesSection;
