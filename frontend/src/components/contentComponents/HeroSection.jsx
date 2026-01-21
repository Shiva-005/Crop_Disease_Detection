const HeroSection = ({ scrollToSection }) => (
    <section id="home" className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-5xl md:text-6xl font-bold text-green-700 mb-4">
                    🌿 Protect Your Plants
                </h1>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
                    AI-Powered Disease Detection
                </h2>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                    Upload a leaf image and get instant diagnosis, identify the cause, and discover effective treatments to save your crops
                </p>
                <button
                    onClick={() => scrollToSection('upload')}
                    className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
                >
                    <span>Start Diagnosis</span>
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            <StatsGrid />
        </div>
    </section>
);