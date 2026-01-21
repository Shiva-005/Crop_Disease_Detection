import { CheckCircle } from 'lucide-react';

const TipsBox = () => (
    <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
        <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" />
            Tips for Best Results
        </h3>
        <ul className="text-blue-800 space-y-1 ml-7">
            <li>Take photos in natural daylight for accurate color detection</li>
            <li>Ensure the leaf fills most of the frame</li>
            <li>Capture clear images of affected areas</li>
            <li>Use JPG format for optimal processing</li>
        </ul>
    </div>
);

export default TipsBox;
