import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold">Brand</h3>
                        <p className="text-gray-400 text-sm">
                            Creating professional digital experiences.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
                            <li><Link href="/careers" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</Link></li>
                            <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
                            <li><Link href="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
                            <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            {/* Social media icons placeholder */}
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition-colors">
                                <span className="sr-only">Facebook</span>
                                <div className="w-5 h-5 bg-gray-400"></div>
                            </a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition-colors">
                                <span className="sr-only">Twitter</span>
                                <div className="w-5 h-5 bg-gray-400"></div>
                            </a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition-colors">
                                <span className="sr-only">LinkedIn</span>
                                <div className="w-5 h-5 bg-gray-400"></div>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Brand Name. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0">
                        <span className="text-gray-600 text-xs">Designed by ...</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
