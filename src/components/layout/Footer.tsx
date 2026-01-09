import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#0f1f18] text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Column 1: Brand & Subscribe */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            {/* Logo Mockup */}
                            <div className="relative h-8 w-8">
                                <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse"></div>
                                <div className="absolute inset-1 bg-primary rounded-tr-lg rounded-bl-lg"></div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white leading-none">Medico<span className="text-primary">Express</span></span>
                                <span className="text-[10px] text-gray-400 uppercase tracking-wider">Smarter. Reliable. Value Buy</span>
                            </div>
                        </Link>

                        <p className="text-sm leading-relaxed text-gray-400">
                            Online Pharmacy. All medicines/healthcare products sold on Medico Express All over the Tamilnadu.
                        </p>

                        <div className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                className="w-full px-4 py-2.5 bg-white text-gray-900 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-2.5 rounded transition-colors uppercase text-sm">
                                Subscribe
                            </button>
                        </div>
                    </div>

                    {/* Column 2: Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-white font-semibold tracking-wider uppercase text-sm border-b border-gray-700 pb-2 inline-block">
                            Contact Info
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3 items-start">
                                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>
                                    SF NO 738/2C, Goldwins, Avinashi Road, Civil Aerodrome, Coimbatore, Tamil Nadu, 641014.
                                </span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                                <span>93844 22231</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                                <span>medicoexpress2023@gmail.com</span>
                            </li>
                        </ul>
                        {/* Social Icons */}
                        <div className="flex gap-4 pt-2">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-white font-semibold tracking-wider uppercase text-sm border-b border-gray-700 pb-2 inline-block">
                            Quick Links
                        </h3>
                        <ul className="space-y-2 text-sm">
                            {['Home', 'Medication', 'Health Care', 'Medical Device', 'Terms & Conditions', 'Privacy Policy', 'Return Policy', 'About Us', 'Site Map'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="hover:text-primary transition-colors block">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: My Account */}
                    <div className="space-y-6">
                        <h3 className="text-white font-semibold tracking-wider uppercase text-sm border-b border-gray-700 pb-2 inline-block">
                            My Account
                        </h3>
                        <ul className="space-y-2 text-sm">
                            {['Login', 'Order History', 'My Wishlist', 'Track Order'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="hover:text-primary transition-colors block">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                    <p>© 2026 Medico Express. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
