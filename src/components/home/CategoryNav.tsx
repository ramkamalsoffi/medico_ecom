import Link from 'next/link';
import clsx from 'clsx';

const categories = [
    { name: 'Medication', href: '/medication' },
    { name: 'Health Care', href: '/healthcare' },
    { name: 'Medical Device', href: '/medical-device' },
];

export default function CategoryNav() {
    return (
        <div className="bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="flex space-x-8 overflow-x-auto no-scrollbar py-3">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            href={category.href}
                            className="text-gray-600 hover:text-primary whitespace-nowrap text-sm font-medium transition-colors"
                        >
                            {category.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
    );
}
