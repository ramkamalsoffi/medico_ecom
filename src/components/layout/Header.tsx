"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Search, Heart, ShoppingCart, User, LogOut, FileText } from 'lucide-react';
import clsx from 'clsx';

export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth state
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

    return (
        <header className="bg-primary shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20 gap-4">
                    {/* LEFT: Brand */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold text-white hover:opacity-90 transition-opacity">
                            Medico Express
                        </Link>
                    </div>

                    {/* CENTER: Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-lg mx-auto">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-6 w-6 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-3 border-transparent rounded-md leading-5 bg-white/90 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-white sm:text-base transition-colors"
                                placeholder="Search for products..."
                            />
                        </div>
                    </div>

                    {/* RIGHT: Icons */}
                    <div className="flex items-center space-x-4 sm:space-x-8">
                        <Link href="/wishlist" className="text-white hover:text-white/80 transition-opacity">
                            <span className="sr-only">Wishlist</span>
                            <Heart className="h-7 w-7" />
                        </Link>

                        <Link href="/cart" className="text-white hover:text-white/80 transition-opacity relative">
                            <span className="sr-only">Cart</span>
                            <ShoppingCart className="h-7 w-7" />
                            {/* Optional: Cart Badge example */}
                            {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">2</span> */}
                        </Link>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={toggleProfile}
                                className="flex items-center text-white hover:text-white/80 focus:outline-none relative transition-opacity"
                            >
                                <span className="sr-only">Profile</span>
                                <User className="h-7 w-7" />
                                {!isLoggedIn && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                        !
                                    </span>
                                )}
                            </button>

                            {/* Dropdown Menu */}
                            {isProfileOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 z-50">
                                    {isLoggedIn ? (
                                        <>
                                            <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                                                Hello, User
                                            </div>
                                            <Link
                                                href="/profile"
                                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                <FileText className="h-4 w-4 mr-2" />
                                                Details
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    setIsLoggedIn(false);
                                                    setIsProfileOpen(false);
                                                }}
                                                className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                            >
                                                <LogOut className="h-4 w-4 mr-2" />
                                                Logout
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <div className="px-4 py-2 text-xs text-gray-500">
                                                Welcome! Please login.
                                            </div>
                                            <Link
                                                href="/login"
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                onClick={() => {
                                                    // For demo purposes, let's toggle login state here if it wasn't a real link
                                                    setIsProfileOpen(false);
                                                }}
                                            >
                                                Login / Register
                                            </Link>
                                            {/* Temporary Dev Toggle */}
                                            <button
                                                onClick={() => setIsLoggedIn(true)}
                                                className="block w-full text-left px-4 py-2 text-xs text-blue-500 hover:bg-blue-50"
                                            >
                                                (Dev: Toggle Login)
                                            </button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
