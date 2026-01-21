import { CheckCircle } from 'lucide-react';

const formatTextToList = (text) => {
    if (!text) return null;

    // Split by "." or ";" followed by optional spaces
    const sentences = text.split(/[.;]\s*/).filter(Boolean);

    return (
        <ul className="list-disc pl-5 space-y-1">
            {sentences.map((sentence, index) => (
                <li key={index} className="leading-relaxed">
                    {sentence.trim()}
                </li>
            ))}
        </ul>
    );
};

const ResultCard = ({ bgColor, borderColor, textColor, title, content, children }) => (
    <div className={`${bgColor} border-l-4 ${borderColor} p-6 rounded-r-lg`}>
        {children || (
            <>
                <h4 className={`font-semibold ${textColor.replace('text-', 'text-').replace('-800', '-900')} mb-2`}>
                    {title}
                </h4>
                <div className={textColor}>{formatTextToList(content)}</div>
            </>
        )}
    </div>
);

const ResultDisplay = ({ result }) => {
    // If no disease or background image detected, show "--" instead of confidence value
    const isHealthyOrBackground =
        result?.cause?.includes('No disease or plant detected');

    const displayConfidence = isHealthyOrBackground ? '--' : result?.confidence;

    return (
        <div className="mt-8 space-y-6">
            <ResultCard
                bgColor="bg-green-50"
                borderColor="border-green-500"
                textColor="text-green-800"
            >
                <h3 className="text-2xl font-bold text-green-800 mb-2">
                    Disease Detected: {result.disease}
                </h3>
                {/* <p className="text-green-700">
                    Confidence: {displayConfidence}
                </p> */}
            </ResultCard>

            <ResultCard
                bgColor="bg-yellow-50"
                borderColor="border-yellow-500"
                textColor="text-yellow-800"
                title="Cause:"
                content={result.cause}
            />

            <ResultCard
                bgColor="bg-orange-50"
                borderColor="border-orange-500"
                textColor="text-orange-800"
                title="Symptoms:"
                content={result.symptoms}
            />

            <ResultCard
                bgColor="bg-blue-50"
                borderColor="border-blue-500"
                textColor="text-blue-800"
                title="Treatment & Prevention:"
                content={result.cure}
            />
        </div>
    );
};

export default ResultDisplay;
