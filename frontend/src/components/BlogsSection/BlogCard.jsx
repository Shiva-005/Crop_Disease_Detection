import BlogMeta from './BlogMeta';
import { ChevronRight } from 'lucide-react';

const BlogCard = ({ blog }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
        <div className="h-48  from-green-400 to-green-600"></div>
        <div className="p-6">
            <BlogMeta category={blog.category} readTime={blog.readTime} />
            <h3 className="text-xl font-semibold text-gray-800 mb-3 hover:text-green-600 transition">
                {blog.title}
            </h3>
            <p className="text-gray-600 mb-4">{blog.excerpt}</p>
            <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{blog.date}</span>
                <button className="text-green-600 font-semibold hover:text-green-700 flex items-center">
                    Read More <ChevronRight className="w-4 h-4 ml-1" />
                </button>
            </div>
        </div>
    </div>
);

export default BlogCard;
