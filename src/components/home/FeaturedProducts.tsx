"use client";

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

const products = [
    { id: 1, name: "Abvida 50 mg Tablet 15's", price: 163.31, originalPrice: 181.46, discount: "10%", rx: true, color: "bg-blue-100" },
    { id: 2, name: "Acitrom 0.5 mg Tablet 10's", price: 54.47, originalPrice: 60.52, discount: "10%", rx: true, color: "bg-pink-100" },
    { id: 3, name: "Combinorm Wash 100ml", price: 198.00, originalPrice: 220.00, discount: "10%", rx: false, color: "bg-green-100" },
    { id: 4, name: "Bifilac Dry Syrup 50ml", price: 101.15, originalPrice: 119.00, discount: "15%", rx: true, color: "bg-yellow-100" },
    { id: 5, name: "Veloz D Capsule 10's", price: 184.55, originalPrice: 205.05, discount: "10%", rx: true, color: "bg-purple-100" },
    { id: 6, name: "MENSOVIT PLUS CAP 6S", price: 229.82, originalPrice: 255.36, discount: "10%", rx: false, color: "bg-orange-100" },
    { id: 7, name: "Shelcal 500 Tablet 15's", price: 118.00, originalPrice: 131.30, discount: "10%", rx: false, color: "bg-teal-100" },
    { id: 8, name: "Pan 40 Tablet 15's", price: 145.00, originalPrice: 165.50, discount: "12%", rx: true, color: "bg-indigo-100" },
];

export default function FeaturedProducts() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            // Scroll by approximately one container width or card width * 4
            const scrollAmount = current.clientWidth;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-primary pl-3">
                        Featured Products
                    </h2>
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
                                <div className="absolute top-3 left-3 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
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
                                    <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
                                    <span className="text-lg font-bold text-green-600">₹{product.originalPrice}</span>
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
