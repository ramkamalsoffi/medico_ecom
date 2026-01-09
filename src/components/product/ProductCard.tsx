"use client";

import { Star, ShoppingCart, Heart, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

export interface Product {
    id: number | string;
    name: string;
    price: number;
    originalPrice: number;
    discount: string;
    rx: boolean;
    color: string;
    image?: string; // Optional real image url for future
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="flex-shrink-0 w-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/30 group overflow-hidden">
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
    );
}
