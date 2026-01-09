import { Upload, Search, FileText } from 'lucide-react';

export default function HeroWidgets() {
    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Widget 1: Prescription Upload */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex-1 flex flex-col justify-center items-center text-center space-y-6">
                <div className="relative">
                    <div className="absolute -inset-2 bg-blue-100 rounded-full opacity-50 blur-sm"></div>
                    <FileText className="h-12 w-12 text-blue-500 relative z-10" />
                    <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-1 border-2 border-white z-20">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-bold text-gray-800">Place Your Order</h3>
                    <p className="text-blue-900 font-semibold text-sm">through Prescription</p>
                </div>

                <button className="w-full bg-[#1e7e34] hover:bg-[#155724] text-white py-2 px-4 rounded-md shadow-sm transition-colors font-medium text-sm">
                    Upload
                </button>
            </div>

            {/* Widget 2: Pincode Check */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Check Pincode Availability:</h3>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Ex: 624001"
                        className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-gray-50"
                    />
                    <button className="absolute right-0 top-0 bottom-0 px-3 text-gray-400 hover:text-primary transition-colors">
                        <Search className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
