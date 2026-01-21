import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import ImageUpload from "./ImageUpload";
import TipsBox from "./TipsBox";

const containerVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const UploadSection = () => (
  <motion.section
    id="upload"
    className="py-20 px-4 sm:px-6 lg:px-8 font-inter flex flex-col items-center justify-center"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={containerVariants}
  >
    <motion.div
      className="max-w-4xl mx-auto text-center"
      variants={childVariants}
    >
      <SectionHeader
        title="Diagnose Your Plant 🌱"
        subtitle="Upload a clear image of your leaf to identify diseases instantly with AI"
      />
    </motion.div>

    {/* Image Upload Animation */}
    <motion.div
      variants={childVariants}
      className="w-[90vw] mt-1 flex justify-center"
    >
      <ImageUpload />
    </motion.div>

    {/* Tips Box Animation */}
    <motion.div
      variants={childVariants}
      className="w-full mt-10"
    >
      <TipsBox />
    </motion.div>
  </motion.section>
);

export default UploadSection;
