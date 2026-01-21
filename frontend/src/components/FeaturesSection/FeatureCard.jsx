const FeatureCard = ({ feature }) => (
    <div className="bg-green-50 rounded-xl p-6 hover:shadow-lg transition transform hover:-translate-y-1">
        <div className="text-green-600 mb-4">{feature.icon}</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
        <p className="text-gray-600">{feature.description}</p>
    </div>
);

export default FeatureCard;
