import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CategoryListingHome({ onCategoryClick, onSeeAll }) {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const categories = [
    {
      id: 1,
      name: "Paan Corner",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-12/paan-corner_web.png",
    },
    {
      id: 2,
      name: "Dairy, Bread & Eggs",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-2_10.png",
    },
    {
      id: 3,
      name: "Fruits & Vegetables",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-3_9.png",
    },
    {
      id: 4,
      name: "Cold Drinks & Juices",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-4_9.png",
    },
    {
      id: 5,
      name: "Snacks & Munchies",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-5_4.png",
    },
    {
      id: 6,
      name: "Breakfast & Instant Food",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-6_5.png",
    },
    {
      id: 7,
      name: "Sweet Tooth",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-7_3.png",
    },
    {
      id: 8,
      name: "Bakery & Biscuits",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-8_4.png",
    },
    {
      id: 9,
      name: "Tea, Coffee & Health Drink",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-9_3.png",
    },
    {
      id: 10,
      name: "Atta, Rice & Dal",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-10.png",
    },
    {
      id: 11,
      name: "Masala, Oil & More",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-11.png",
    },
    {
      id: 12,
      name: "Sauces & Spreads",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-12.png",
    },
    {
      id: 13,
      name: "Chicken, Meat & Fish",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-13.png",
    },
    {
      id: 14,
      name: "Organic & Healthy Living",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-14.png",
    },
    {
      id: 15,
      name: "Baby Care",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-15.png",
    },
    {
      id: 16,
      name: "Pharma & Wellness",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-16.png",
    },
    {
      id: 17,
      name: "Cleaning Essentials",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-17.png",
    },
    {
      id: 18,
      name: "Home & Office",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-18.png",
    },
    {
      id: 19,
      name: "Personal Care",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-19.png",
    },
    {
      id: 20,
      name: "Pet Care",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-20.png",
    },
  ];

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = direction === "left" ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (container) {
      setShowLeftArrow(container.scrollLeft > 0);
      setShowRightArrow(
        container.scrollLeft <
          container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  return (
    <div className="py-6 sm:py-8  ">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold">Shop by Category</h2>
        <button
          onClick={onSeeAll}
          className="text-sm font-medium"
          style={{ color: "var(--color-success)" }}
        >
          see all
        </button>
      </div>

      <div className="relative px-4 sm:px-6">
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow hidden sm:block"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryClick(category)}
              className="flex-shrink-0 w-[calc(33.333%-8px)] sm:w-36 bg-white rounded-lg   hover:shadow-lg transition-shadow flex flex-col items-center gap-3 border border-gray-200"
            >
              <div className="w-30 h-30 sm:w-30 sm:h-30 overflow-hidden flex items-center justify-center rounded-lg bg-[#d9ecff]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </button>
          ))}
        </div>

        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow hidden sm:block"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  );
}
