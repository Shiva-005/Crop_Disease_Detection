const StatCard = ({ stat }) => (
    <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <div className="text-3xl font-bold text-green-600 mb-2">{stat.number}</div>
        <div className="text-gray-600">{stat.label}</div>
    </div>
);

// Features Section Component
const FeaturesSection = () => {
    const features = [
        {
            icon: <Camera className="w-8 h-8" />,
            title: "Instant Detection",
            description: "Upload a photo and get instant AI-powered disease diagnosis within seconds"
        },
        {
            icon: <Search className="w-8 h-8" />,
            title: "Accurate Analysis",
            description: "Advanced machine learning algorithms trained on thousands of plant diseases"
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Treatment Solutions",
            description: "Get detailed treatment plans and preventive measures for detected diseases"
        },
        {
            icon: <BookOpen className="w-8 h-8" />,
            title: "Disease Database",
            description: "Access comprehensive information about causes, symptoms, and cures"
        }
    ];

    return (
        <section id="features" className="py-16 bg-white px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    title="Why Choose PlantCare AI?"
                    subtitle="Advanced technology for healthier plants and better yields"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};