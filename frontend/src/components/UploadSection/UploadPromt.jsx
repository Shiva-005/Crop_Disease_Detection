import { Upload } from 'lucide-react';

const UploadPrompt = ({ handleImageChange }) => (
    <div>
        <Upload className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <label className="cursor-pointer">
            <span className="bg-green-600 text-white px-6 py-3 rounded-full inline-block hover:bg-green-700 transition">
                Choose Image
            </span>
            <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
            />
        </label>
        <p className="text-gray-500 mt-4">or drag and drop your image here</p>
    </div>
);

export default UploadPrompt;
