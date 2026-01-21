import UploadPrompt from './UploadPrompt';
import ImagePreview from './ImagePreview';

const UploadArea = ({ preview, handleImageChange, handleAnalyze, analyzing }) => (
    <div className=" border-3 border-dashed border-green-300 rounded-xl p-8 text-center">
        {!preview ? (
            <UploadPrompt handleImageChange={handleImageChange} />
        ) : (
            <ImagePreview
                preview={preview}
                handleAnalyze={handleAnalyze}
                analyzing={analyzing}
                handleImageChange={handleImageChange}
            />
        )}
    </div>
);

export default UploadArea;
