"use client";

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

const products = [
    { id: 1, name: "Acicarb 650 mg Tablet 10's", price: 51.00, originalPrice: 60.00, discount: "15%", rx: true, color: "bg-gray-100" },
    { id: 2, name: "NACSAVE Tablet 10's", price: 102.00, originalPrice: 120.00, discount: "15%", rx: true, color: "bg-gray-200" },
    { id: 3, name: "REFERVIT Tablet 10's", price: 83.60, originalPrice: 95.00, discount: "12%", rx: true, color: "bg-gray-100" },
    { id: 4, name: "CILINIRON 10MG tablet 10's", price: 55.20, originalPrice: 60.00, discount: "8%", rx: true, color: "bg-gray-200" },
    { id: 5, name: "AZTOLET 20MG Tablet 10's", price: 237.60, originalPrice: 270.00, discount: "12%", rx: true, color: "bg-gray-100" },
    { id: 6, name: "Abvida 50 mg Tablet 15's", price: 163.31, originalPrice: 181.46, discount: "10%", rx: true, color: "bg-blue-100" },
    { id: 7, name: "Metformin 500mg", price: 45.00, originalPrice: 50.00, discount: "10%", rx: true, color: "bg-gray-200" },
    { id: 8, name: "Atorvastatin 10mg", price: 120.00, originalPrice: 150.00, discount: "20%", rx: true, color: "bg-gray-100" },
];

export default function BestSelling() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = current.clientWidth;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                    <div className="flex items-center space-x-4">
                        <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-primary pl-3">
                            Best Selling
                        </h2>
                        <span className="bg-[#a3d154] text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                            Top 20
                        </span>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            onClick={() => scroll('left')}
                            className="p-2 rounded-full border border-gray-200 bg-white hover:bg-primary hover:text-white hover:border-primary transition-all text-gray-500 shadow-sm"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="p-2 rounded-full border border-gray-200 bg-white hover:bg-primary hover:text-white hover:border-primary transition-all text-gray-500 shadow-sm"
                            aria-label="Scroll right"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex space-x-6 overflow-x-auto no-scrollbar pb-6 -mx-4 px-4 sm:px-0 scroll-smooth snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="flex-shrink-0 w-[240px] sm:w-[280px] md:w-[calc(25%-18px)] snap-start bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/30 group overflow-hidden"
                        >
                            {/* Image / Color Placeholder */}
                            <div className={clsx("h-48 w-full relative group-hover:opacity-90 transition-opacity", product.color)}>
                                {/* Discount Badge */}
                                <div className="absolute top-3 left-3 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm z-10">
                                    {product.discount} OFF
                                </div>

                                {/* Placeholder Icon */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                    <div className="text-4xl font-black text-black/20">IMG</div>
                                </div>

                                {/* Hover Action Buttons */}
                                <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                    <button className="p-1.5 bg-white rounded-full shadow-md text-gray-500 hover:bg-primary hover:text-white transition-colors" title="Add to Wishlist">
                                        <Heart className="h-4 w-4" />
                                    </button>
                                    <button className="p-1.5 bg-white rounded-full shadow-md text-gray-500 hover:bg-primary hover:text-white transition-colors" title="Compare">
                                        <RefreshCw className="h-4 w-4" />
                                    </button>
                                    <button className="p-1.5 bg-white rounded-full shadow-md text-gray-500 hover:bg-primary hover:text-white transition-colors" title="Add to Cart">
                                        <ShoppingCart className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-4 space-y-2">
                                <div className="flex justify-between items-start">
                                    {product.rx && (
                                        <span className="text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">Rx</span>
                                    )}
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-3 w-3 fill-current" />
                                        ))}
                                    </div>
                                </div>

                                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 h-10 group-hover:text-primary transition-colors">
                                    {product.name}
                                </h3>

                                <div className="flex items-baseline space-x-2 pt-1">
                                    <span className="text-sm text-gray-400 line-through">Rs {product.originalPrice.toFixed(2)}</span>
                                    <span className="text-lg font-bold text-green-600">Rs {product.price.toFixed(2)}</span>
                                </div>

                                <button className="w-full mt-3 py-2 rounded-lg bg-gray-50 text-gray-700 font-medium text-sm group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center space-x-2">
                                    <ShoppingCart className="h-4 w-4" />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
