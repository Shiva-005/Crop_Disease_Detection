const StepCard = ({ step }) => (
    <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-72 max-w-xs sm:max-w-sm md:max-w-md">
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
            {step.icon}
        </div>
        <h3 className="text-lg sm:text-xl font-semibold mb-3 text-green-800 wrap-break-words">
            {step.title}
        </h3>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed wrap-break-words whitespace-normal px-2">
            {step.description}
        </p>
    </div>
);

export default StepCard;
