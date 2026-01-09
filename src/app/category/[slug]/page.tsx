import Sidebar from '@/components/category/Sidebar';
import CategoryFilters from '@/components/category/CategoryFilters';
import ProductCard from '@/components/product/ProductCard';
import Pagination from '@/components/ui/Pagination';

// Dummy products generator
const generateProducts = (category: string) => {
    return Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        name: `${category} Product ${i + 1}`,
        price: Math.floor(Math.random() * 200) + 50,
        originalPrice: Math.floor(Math.random() * 100) + 250,
        discount: `${Math.floor(Math.random() * 20) + 5}%`,
        rx: Math.random() > 0.5,
        color: ['bg-blue-100', 'bg-pink-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100'][i % 5]
    }));
};

export default async function CategoryPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    // Simple slug formatting for title
    const title = params.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const products = generateProducts(title);

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <Sidebar activeCategory={title} />

                    {/* Main Content */}
                    <div className="flex-1">
                        <CategoryFilters title={title} />

                        <div className="flex justify-center sm:block">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 w-full max-w-[300px] sm:max-w-none">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>

                        <Pagination />
                    </div>
                </div>
            </div>
        </div>
    );
}
