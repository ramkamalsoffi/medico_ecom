import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination() {
    return (
        <div className="flex justify-center mt-12">
            <nav className="flex items-center space-x-2">
                <button className="p-2 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition-colors disabled:opacity-50">
                    <ChevronLeft className="h-4 w-4" />
                </button>

                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-[#a3d154] text-white font-medium text-sm shadow-sm hover:bg-primary transition-colors">
                    1
                </button>
                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                    2
                </button>
                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                    3
                </button>
                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                    4
                </button>
                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                    5
                </button>

                <span className="px-2 text-gray-400">...</span>

                <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                    10
                </button>

                <button className="p-2 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition-colors">
                    <ChevronRight className="h-4 w-4" />
                </button>
            </nav>
        </div>
    );
}
