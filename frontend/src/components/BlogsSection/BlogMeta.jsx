import { Clock } from 'lucide-react';

const BlogMeta = ({ category, readTime }) => (
    <div className="flex items-center text-sm text-gray-500 mb-3">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mr-3">
            {category}
        </span>
        <Clock className="w-4 h-4 mr-1" />
        <span>{readTime}</span>
    </div>
);

export default BlogMeta;
