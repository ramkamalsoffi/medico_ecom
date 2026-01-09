import CategoryNav from "@/components/home/CategoryNav";
import HeroSlider from "@/components/home/HeroSlider";
import HeroWidgets from "@/components/home/HeroWidgets";
import ShopByCategory from "@/components/home/ShopByCategory";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BestSelling from "@/components/home/BestSelling";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <CategoryNav />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[450px]">
          {/* Left: Hero Slider */}
          <div className="lg:w-3/4 w-full h-full">
            <HeroSlider />
          </div>

          {/* Right: Widgets */}
          <div className="lg:w-1/4 w-full h-full">
            <HeroWidgets />
          </div>
        </div>

        <div className="mt-12">
          <ShopByCategory />
        </div>

        <div className="mt-12">
          <FeaturedProducts />
        </div>

        <div className="mt-12">
          <BestSelling />
        </div>
      </div>
    </div>
  );
}
