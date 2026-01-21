import StepCard from './StepCard';
import { Upload, Search, Shield, ArrowRight, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
    {
        icon: <Upload className="w-8 h-8 text-green-600" />,
        title: "1. Upload Image",
        description: "Take or upload a photo of the affected plant leaf."
    },
    {
        icon: <Search className="w-8 h-8 text-green-600" />,
        title: "2. AI Analysis",
        description: "Our AI analyzes the image and identifies the disease."
    },
    {
        icon: <Shield className="w-8 h-8 text-green-600" />,
        title: "3. Get Treatment",
        description: "Receive detailed diagnosis, cause, and cure recommendations."
    }
];

const HowItWorksSection = () => (
    <section id="How it Works?" className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-green-900 to-emerald-800 text-transparent bg-clip-text">
                How It Works?
            </h2>
            <p className="text-lg text-gray-600 mb-12">
                Follow these simple steps to diagnose and treat your plant's disease.
            </p>

            {/* Single flex container that holds cards & arrows as individual members */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.3, duration: 0.6 }}
                        className="shrink-0"
                    >
                        <StepCard step={step} />
                    </motion.div>
                )).flatMap((item, index) =>
                    index < steps.length - 1
                        ? [
                            item,
                            <motion.div
                                key={`arrow-${index}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.4 }}
                                className="shrink-0"
                            >
                                {/* Horizontal on desktop, vertical on mobile */}
                                <div className="hidden md:flex items-center justify-center">
                                    <ArrowRight className="w-10 h-10 text-green-700 animate-pulse" />
                                </div>
                                <div className="flex md:hidden items-center justify-center">
                                    <ArrowDown className="w-10 h-10 text-green-700 animate-bounce" />
                                </div>
                            </motion.div>
                        ]
                        : [item]
                )}
            </div>
        </div>
    </section>
);

export default HowItWorksSection;
