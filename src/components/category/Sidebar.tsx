"use client";

import Link from 'next/link';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

interface CategoryItem {
    name: string;
    href?: string;
    children?: string[]; // Simplified children as strings for now
}

const defaultCategories: CategoryItem[] = [
    {
        name: 'Medication',
        href: '/medication',
        children: [
            'Mind Care',
            'Kidney Care',
            'Surgical & First Aid',
            'Diabetic Care',
            'Oral Care',
            'Sexual Care',
            'Covid Care',
            'Multivitamins',
            'Antibiotics',
            'Skin Care',
            'Lungs Care',
            'Stomach Care'
        ]
    },
    { name: 'Health Care', href: '/healthcare' },
    { name: 'Medical Device', href: '/medical-device' }
];

interface SidebarProps {
    activeCategory?: string;
    categories?: CategoryItem[];
}

export default function Sidebar({ activeCategory = 'Mind Care', categories = defaultCategories }: SidebarProps) {
    // Helper to check if a category or its children match the active category (case-insensitive)
    const isActive = (cat: CategoryItem) => {
        const activeNorm = activeCategory.toLowerCase();
        if (cat.name.toLowerCase() === activeNorm) return true;
        return cat.children?.some(child => child.toLowerCase() === activeNorm);
    };

    // State to track expanded items.
    const [expanded, setExpanded] = useState<string[]>(() => {
        // Auto-expand if active category matches parent or is a child
        return categories
            .filter(c => isActive(c))
            .map(c => c.name);
    });

    const toggleExpand = (name: string) => {
        setExpanded(prev =>
            prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
        );
    };

    return (
        <aside className="w-72 flex-shrink-0 hidden md:block">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <ul className="py-2">
                    {categories.map((cat) => {
                        const isExpanded = expanded.includes(cat.name);
                        const isParentActive = cat.name.toLowerCase() === activeCategory.toLowerCase();
                        const hasChildren = cat.children && cat.children.length > 0;

                        return (
                            <li key={cat.name}>
                                {/* Parent Item */}
                                <div
                                    className={clsx(
                                        "flex items-center justify-between px-5 py-4 text-sm transition-colors cursor-pointer select-none",
                                        isParentActive ? "text-primary font-semibold" : "text-gray-700 hover:text-primary hover:bg-gray-50",
                                        "border-b border-gray-50 last:border-none"
                                    )}
                                    // Expand on click
                                    onClick={() => toggleExpand(cat.name)}
                                >
                                    <span className="flex-1 font-medium">{cat.name}</span>
                                    {hasChildren && (
                                        isExpanded ?
                                            <ChevronDown className="h-4 w-4 text-gray-400" /> :
                                            <ChevronRight className="h-4 w-4 text-gray-400" />
                                    )}
                                </div>

                                {/* Children Items (Accordion) */}
                                {hasChildren && isExpanded && (
                                    <ul className="bg-gray-50/50 py-1 border-t border-gray-100">
                                        {cat.children!.map((child) => {
                                            const isActiveChild = child.toLowerCase() === activeCategory.toLowerCase();
                                            return (
                                                <li key={child}>
                                                    <Link
                                                        href={`/category/${child.toLowerCase().replace(/ /g, '-')}`}
                                                        className={clsx(
                                                            "flex items-center justify-between px-6 py-2.5 text-sm transition-colors",
                                                            isActiveChild
                                                                ? "text-primary font-bold bg-green-50/80 border-l-4 border-primary"
                                                                : "text-gray-500 hover:text-primary hover:bg-gray-50"
                                                        )}
                                                    >
                                                        <span>{child}</span>
                                                        {isActiveChild && <ChevronRight className="h-4 w-4" />}
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </aside>
    );
}
