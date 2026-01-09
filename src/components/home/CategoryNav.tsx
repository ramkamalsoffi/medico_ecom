"use client";

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const categories = [
    {
        name: 'Medication',
        href: '/medication',
        hasDropdown: true,
        subCategories: [
            'Mind Care', 'Kidney Care', 'Surgical & First Aid', 'Diabetic Care', 'Oral Care', 'Sexual Care', 'Covid Care',
            'Multivitamins', 'Antibiotics', 'Skin Care', 'Lungs Care', 'Stomach Care', 'Fever & Immunity', 'Cold & Cough',
            'Liver Care', 'Ear Care', 'Eye Care', 'Pain Relief', 'Ortho Care', 'Heart Care'
        ]
    },
    { name: 'Health Care', href: '/healthcare' },
    { name: 'Medical Device', href: '/medical-device' },
];

export default function CategoryNav() {
    return (
        <div className="bg-white border-b border-gray-100 relative z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="flex space-x-8 py-3">
                    {categories.map((category) => (
                        <div key={category.name} className="relative group">
                            <Link
                                href={category.href}
                                className="flex items-center text-gray-700 hover:text-primary whitespace-nowrap text-sm font-medium transition-colors py-2"
                            >
                                {category.name}
                                {category.hasDropdown && <ChevronDown className="h-4 w-4 ml-1" />}
                            </Link>

                            {/* Mega Menu Dropdown */}
                            {category.hasDropdown && (
                                <div className="absolute top-full left-0 w-[600px] bg-white shadow-xl rounded-b-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top px-6 py-6 z-50">
                                    <div className="grid grid-cols-3 gap-y-4 gap-x-8 max-h-[400px] overflow-y-auto custom-scrollbar">
                                        {category.subCategories?.map((sub) => (
                                            <Link
                                                key={sub}
                                                href={`/category/${sub.toLowerCase().replace(/ /g, '-')}`}
                                                className="text-sm text-gray-600 hover:text-primary hover:font-semibold transition-colors block py-1"
                                            >
                                                {sub}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </div>

            <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ccc; 
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #aaa; 
        }
      `}</style>
        </div>
    );
}
