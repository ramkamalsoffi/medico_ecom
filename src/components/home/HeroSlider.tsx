"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';
import clsx from 'clsx';

const slides = [
    {
        id: 1,
        title: "Need Medicines?",
        subtitle: "Just Pickup our Call",
        description: "We'll take Care of the Rest....",
        steps: [
            "Login to Account",
            "Upload Prescription",
            "Select Shipping Address",
            "Attend Our Call For Confirmation",
            "Get Payment Link in E mail",
            "Get Medicines On Time"
        ]
    },
    {
        id: 2,
        title: "Quality Healthcare",
        subtitle: "Delivered to Doorstep",
        description: "Your health is our priority.",
        steps: [
            "Browse Products",
            "Add to Cart",
            "Secure Checkout",
            "Fast Delivery",
            "Genuine Products",
            "24/7 Support"
        ]
    },
    {
        id: 3,
        title: "Medical Devices",
        subtitle: "Trusted Brands Only",
        description: "Equipment you can rely on.",
        steps: [
            "Search Equipment",
            "Check Specifications",
            "Compare Brands",
            "Order Online",
            "Warranty Support",
            "Easy Returns"
        ]
    }
];

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds per slide

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7]">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-primary slanted-bg opacity-90 rounded-l-[100px] transform translate-x-20"></div>

            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={clsx(
                        "absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center p-8 md:p-12",
                        index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                    )}
                >
                    <div className="relative z-20 w-full flex flex-col md:flex-row gap-8 items-center md:items-start justify-between">
                        {/* Left Content */}
                        <div className="flex-1 space-y-4 max-w-lg">
                            <div className="flex items-center space-x-2">
                                {/* Logo Placeholder */}
                                <div className="text-2xl font-bold text-primary">MedicoExpress</div>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                                {slide.title}
                            </h2>
                            <h3 className="text-3xl md:text-4xl text-green-700 font-medium">
                                {slide.subtitle}
                            </h3>
                            <p className="text-gray-600 text-lg">
                                {slide.description}
                            </p>
                            <div className="flex space-x-4 pt-4 text-primary">
                                <MessageCircle className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" />
                                <Twitter className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" />
                                <Instagram className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" />
                                <Facebook className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" />
                            </div>
                        </div>

                        {/* Right Content (Steps) */}
                        <div className="flex-1 hidden md:flex flex-col items-end space-y-3">
                            {slide.steps.map((step, idx) => (
                                <div key={idx} className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-green-900 flex items-center w-fit transform hover:translate-x-[-5px] transition-transform">
                                    <span className="w-6 h-6 rounded-full bg-white border-2 border-green-500 flex items-center justify-center text-xs mr-3 font-bold text-green-700">
                                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                    </span>
                                    {step}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}

            {/* Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/50 hover:bg-white shadow-md transition-all text-gray-700 hover:text-primary"
            >
                <ChevronLeft className="h-6 w-6" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/50 hover:bg-white shadow-md transition-all text-gray-700 hover:text-primary"
            >
                <ChevronRight className="h-6 w-6" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={clsx(
                            "w-2 h-2 rounded-full transition-all",
                            currentSlide === idx ? "bg-primary w-6" : "bg-gray-300"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
