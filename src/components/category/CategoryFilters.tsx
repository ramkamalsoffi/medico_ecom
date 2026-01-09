import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function CategoryFilters({ title }: { title: string }) {
    return (
        <div className="mb-6">
            {/* Breadcrumb */}
            <div className="text-xs text-gray-500 mb-4">
                <Link href="/" className="hover:text-primary">Home</Link>
                <span className="mx-2">/</span>
                <Link href="#" className="hover:text-primary">All Categories</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">"{title}"</span>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>

                <div className="flex gap-4 w-full sm:w-auto">
                    {/* Brands Dropdown */}
                    <div className="relative group flex-1 sm:w-48">
                        <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Brands</label>
                        <button className="w-full flex justify-between items-center bg-white border border-gray-200 rounded px-3 py-2 text-sm text-gray-700 hover:border-primary focus:outline-none">
                            <span>All Brands</span>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                        </button>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative group flex-1 sm:w-48">
                        <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Sort by</label>
                        <button className="w-full flex justify-between items-center bg-white border border-gray-200 rounded px-3 py-2 text-sm text-gray-700 hover:border-primary focus:outline-none">
                            <span>Newest</span>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
