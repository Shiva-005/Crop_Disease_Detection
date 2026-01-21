const StatsGrid = () => {
    const stats = [
        { number: "50K+", label: "Plants Analyzed" },
        { number: "200+", label: "Diseases Detected" },
        { number: "98%", label: "Accuracy Rate" },
        { number: "24/7", label: "Available" }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
                <StatCard key={index} stat={stat} />
            ))}
        </div>
    );
};