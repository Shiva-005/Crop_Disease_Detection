const AboutSection = () => (
    <section
        id="about"
        className="w-full py-20 px-4 sm:px-6 lg:px-8"
    >
        <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-green-900 mb-6">
                About <span className="text-green-800">Phyto Cure</span>
            </h2>

            <div className="max-w-3xl mx-auto text-gray-700 space-y-5 leading-relaxed">
                <p className="text-lg sm:text-xl">
                    <span className="font-semibold text-green-700">PlantCare AI</span> is a
                    cutting-edge platform designed to help farmers, gardeners, and plant
                    enthusiasts protect their crops from diseases. Using advanced machine
                    learning algorithms, we provide instant, accurate diagnosis and
                    treatment recommendations to help you maintain healthy plants and
                    maximize yields.
                </p>

                <p className="text-lg sm:text-xl">
                    Our mission is to make plant disease detection accessible to everyone,
                    combining technology with agricultural expertise to create a
                    healthier, more sustainable future for farming.
                </p>
            </div>

            <div className="mt-10 flex justify-center">
                <div className="h-1 w-32 bg-green-500 rounded-full"></div>
            </div>
        </div>
    </section>
);

export default AboutSection;
