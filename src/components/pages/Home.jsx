import { useState, useEffect } from "react";
import MostSellingProductHome from "./MostSellingProductHome";
import CategoryListingHome from "./CategoryListingHome";
import ListByCategoryRow from "./ListByCategoryRow";

export default function Home({ onProductClick, onCategoryClick, onNavigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const bannerPromos = [
    {
      id: 1,
      title: "Paan corner",
      subtitle: "Your favourite paan shop is now online",
      buttonText: "Shop Now",
      bgColor: "#4ade80",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2022-05/Group-33704.jpg",
    },
  ];

  const smallBanners = [
    {
      id: 1,
      title: "Pharmacy at your doorstep",
      subtitle: "Cough syrups, pain relief sprays & more",
      buttonText: "Order Now",
      bgColor: "#06b6d4",
      image:
        "https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      id: 2,
      title: "Pet Care supplies in minutes",
      subtitle: "Food, treats, toys & more",
      buttonText: "Order Now",
      bgColor: "#fbbf24",
      image:
        "https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      id: 3,
      title: "No time for a diaper run?",
      subtitle: "Get baby care essentials in minutes",
      buttonText: "Order Now",
      bgColor: "#e0e7ff",
      image:
        "https://images.pexels.com/photos/6393342/pexels-photo-6393342.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  // Auto-slide effect for mobile
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % smallBanners.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(timer);
  }, [smallBanners.length]);

  return (
   <div className="max-w-7xl mx-auto px-4 sm:px-6">  
      <div className="hidden sm:block">
        <div
          className="rounded-xl flex flex-col sm:flex-row items-center justify-between overflow-hidden relative min-h-[250px]  "
          style={{
            backgroundImage: `url(${bannerPromos[0].image})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>
      </div>
 
      <div className="sm:hidden">
        <div className="relative overflow-hidden rounded-xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {smallBanners.map((banner) => (
              <div
                key={banner.id}
                className="min-w-full rounded-xl overflow-hidden relative h-[220px]"
                style={{
                  backgroundImage: `url(${banner.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              > 
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div> 
                <div className="relative z-10 p-6 h-full flex flex-col justify-center">
                  <h3 className="text-lg font-bold mb-2 text-white">
                    {banner.title}
                  </h3>
                  <p className="text-sm mb-4 text-white/90">
                    {banner.subtitle}
                  </p>
                  <button className="bg-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:shadow-lg transition-all w-fit">
                    {banner.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {smallBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index
                    ? "bg-white w-6"
                    : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Grid - Hidden on mobile */}
      <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 px-4 lg:grid-cols-3 gap-4 mb-8">
        {smallBanners.map((banner) => (
          <div
            key={banner.id}
            className="rounded-xl overflow-hidden relative min-h-[220px] cursor-pointer hover:shadow-xl transition-shadow"
            style={{
              backgroundImage: `url(${banner.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>

            {/* Content */}
            <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col justify-center">
              <h3 className="text-base sm:text-lg font-bold mb-2 text-white">
                {banner.title}
              </h3>
              <p className="text-xs sm:text-sm mb-4 text-white/90">
                {banner.subtitle}
              </p>
              <button className="bg-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:scale-105 w-fit">
                {banner.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      <CategoryListingHome
        onCategoryClick={onCategoryClick}
        onSeeAll={() => onNavigate("categories")}
      />

      <MostSellingProductHome
        onProductClick={onProductClick}
        onSeeAll={() => onNavigate("products")}
      />
      <ListByCategoryRow
        onProductClick={onProductClick}
        onSeeAll={() => onNavigate("products")}
      />
    </div>
  );
}