"use client";

import { useState } from 'react';
import {
    Heart, Eye, Brain, Ear, Thermometer, Activity, Pill, Droplet,
    Bone, Stethoscope, BriefcaseMedical, CircleOff, Smile,
    Syringe, Sparkles, ShieldCheck, Flame, User, Milk, Baby,
    Scissors, Cross, Scale
} from 'lucide-react';
import clsx from 'clsx';
import { ChevronDown, ChevronUp } from 'lucide-react';

const categories = [
    { id: 1, name: 'Stomach Care', icon: Pill, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 2, name: 'Heart Care', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
    { id: 3, name: 'Ortho Care', icon: Bone, color: 'text-stone-500', bg: 'bg-stone-50' },
    { id: 4, name: 'Pain Relief', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 5, name: 'Eye Care', icon: Eye, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: 6, name: 'Ear Care', icon: Ear, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 7, name: 'Liver Care', icon: Droplet, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 8, name: 'Cold & Cough', icon: Thermometer, color: 'text-teal-500', bg: 'bg-teal-50' },
    { id: 9, name: 'Mind Care', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 10, name: 'Kidney Care', icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-50' }, // Fallback icon
    { id: 11, name: 'Lungs Care', icon: User, color: 'text-sky-500', bg: 'bg-sky-50' }, // Fallback icon
    { id: 12, name: 'Skin Care', icon: Sparkles, color: 'text-pink-500', bg: 'bg-pink-50' },
    { id: 13, name: 'Antibiotics', icon: Syringe, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 14, name: 'Multivitamins', icon: Milk, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { id: 15, name: 'Covid Care', icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-100' },
    { id: 16, name: 'Sexual Care', icon: CircleOff, color: 'text-rose-600', bg: 'bg-rose-100' }, // Discreet icon choice
    { id: 17, name: 'Oral Care', icon: Smile, color: 'text-blue-400', bg: 'bg-blue-100' },
    { id: 18, name: 'Diabetic Care', icon: Droplet, color: 'text-violet-500', bg: 'bg-violet-50' },
    { id: 19, name: 'Surgical Care', icon: Scissors, color: 'text-slate-500', bg: 'bg-slate-50' },
    { id: 20, name: 'Adult Care', icon: User, color: 'text-gray-500', bg: 'bg-gray-50' },
    { id: 21, name: 'Child Care', icon: Baby, color: 'text-fuchsia-500', bg: 'bg-fuchsia-50' },
    { id: 22, name: 'OTC Products', icon: BriefcaseMedical, color: 'text-lime-600', bg: 'bg-lime-50' },
    { id: 23, name: 'Women Care', icon: User, color: 'text-pink-600', bg: 'bg-pink-100' },
    { id: 24, name: 'Weight Mgmt', icon: Scale, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { id: 25, name: 'First Aid', icon: Cross, color: 'text-red-600', bg: 'bg-red-100' },
];

export default function ShopByCategory() {
    const [showAll, setShowAll] = useState(false);

    // Show 12 items by default, or all if toggled
    const displayedCategories = showAll ? categories : categories.slice(0, 12);

    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-primary pl-3">
                        Shop by Therapy
                    </h2>
                    <div className="hidden sm:block">
                        {/* Optional decorative element or "View All" link here if preferred */}
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
                    {displayedCategories.map((category) => (
                        <div
                            key={category.id}
                            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300 cursor-pointer h-32"
                        >
                            <div className={clsx(
                                "w-12 h-12 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300",
                                category.bg
                            )}>
                                <category.icon className={clsx("h-6 w-6", category.color)} />
                            </div>
                            <h3 className="text-xs sm:text-sm font-semibold text-gray-700 text-center group-hover:text-primary transition-colors line-clamp-1">
                                {category.name}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Toggle Button */}
                <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="flex items-center space-x-2 px-6 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-full transition-colors border border-gray-200"
                    >
                        <span>{showAll ? "View Less Therapies" : "View All Therapies"}</span>
                        {showAll ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                </div>
            </div>
        </section>
    );
}
