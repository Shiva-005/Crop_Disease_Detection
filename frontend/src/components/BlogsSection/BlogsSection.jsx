import SectionHeader from '../SectionHeader';
import BlogCard from './BlogCard';

const blogs = [
    {
        title: "Understanding Leaf Blight: Early Detection Saves Crops",
        excerpt: "Leaf blight can devastate entire crops if not detected early. Learn the warning signs and how to prevent this common disease...",
        date: "Nov 2, 2025",
        category: "Disease Guide",
        readTime: "5 min"
    },
    {
        title: "Top 10 Plant Diseases Every Farmer Should Know",
        excerpt: "From powdery mildew to bacterial wilt, understanding these diseases can help you protect your harvest and maximize yields...",
        date: "Oct 28, 2025",
        category: "Education",
        readTime: "8 min"
    },
    {
        title: "Natural vs Chemical Treatments: What Works Best?",
        excerpt: "Exploring the effectiveness of organic solutions compared to chemical treatments for common plant diseases...",
        date: "Oct 25, 2025",
        category: "Treatment",
        readTime: "6 min"
    }
];

const BlogsSection = () => (
    <section id="blogs" className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <SectionHeader
                title="Latest from Our Blog"
                subtitle="Expert insights on plant health and disease management"
            />
            <div className="grid md:grid-cols-3 gap-8">
                {blogs.map((blog, index) => (
                    <BlogCard key={index} blog={blog} />
                ))}
            </div>
            <div className="text-center mt-10">
                <button className="bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition">
                    View All Articles
                </button>
            </div>
        </div>
    </section>
);

export default BlogsSection;
