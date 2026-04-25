import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CategoryListHome({ onCategoryClick, onSeeAll }) {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const categories = [
    {
      id: 1,
      name: 'Center Fresh Spearmint',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/8a165649-9050-491d-b77f-2e652f5f47e4.png',
    },
    {
      id: 2,
      name: 'Trident Spearmint Gum',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/b417aadf-8504-4db2-9560-469a80461509.png',
    },
    {
      id: 3,
      name: 'Chandan Mint Saunf',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d37286d5-2122-4fe2-97fa-5a809e8f7d6f.png',
    },
    {
      id: 4,
      name: 'Barkleys Wintergreen',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/089c870b-8a15-49d0-8d58-b6d026cc4069.png',
    },
    {
      id: 5,
      name: 'Impact Fresh Mints',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/04badfcb-45d1-492b-a9d5-24389c6087f1.png',
    },
    {
      id: 6,
      name: 'Chandan Elaichi Saunf',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/b9afc76e-7bdd-4dce-9c72-9e82d9e810e1.png',
    },
    {
      id: 7,
      name: 'Pass Pass Minty Mix',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/fddf3ba5-8bac-4dce-951c-710382d9ad61.png',
    },
    {
      id: 8,
      name: 'Mentos Mint Candy',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/fe70ea27-8ead-446d-be12-f8f8d45c4d0e.png',
    },
    {
      id: 9,
      name: 'Happydent White Gum',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/815e8dd5-37e9-4dc2-b3f7-ded08e12a7ab.png',
    },
    {
      id: 10,
      name: 'Pulse Candy',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/2a55bb8b-bf09-454b-9233-cc00404c6a5c.png',
    },
    {
      id: 11,
      name: 'Boomer Bubble Gum',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e726d2de-4fdd-4fc3-b314-11017932a1d2.png',
    },
    {
      id: 12,
      name: 'Orbit White Gum',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/56006d0a-d5f9-4fc5-9e06-248c34dbf473.png',
    },
    {
      id: 13,
      name: 'Candyman Eclairs',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/be140a9e-97ca-4277-9bbc-7846ba45ca33.png',
    },
    {
      id: 14,
      name: 'Doublemint Gum',
      image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/cc4df1f4-5624-436f-8903-301226281ebc.png',
    },
  ];

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (container) {
      setShowLeftArrow(container.scrollLeft > 0);
      setShowRightArrow(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  // Split categories into two rows
  const midPoint = Math.ceil(categories.length / 2);
  const firstRow = categories.slice(0, midPoint);
  const secondRow = categories.slice(midPoint);

  const CategoryCard = ({ category }) => (
    <div
      onClick={() => onCategoryClick?.(category)}
      className="flex-shrink-0 w-28 sm:w-32 md:w-36 cursor-pointer group"
    >
      <div className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100">
        <div className="aspect-square p-3 flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="p-2 text-center">
          <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2">
            {category.name}
          </h3>
        </div>
      </div>
    </div>
  );

  return (
    <div className="py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3 sm:mb-4 px-3 sm:px-4 lg:px-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Popular Categories
          </h2>
          <button
            onClick={onSeeAll}
            className="text-xs sm:text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
          >
            see all
          </button>
        </div>

        <div className="relative px-3 sm:px-4 lg:px-6">
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1.5 sm:p-2 shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-x-auto scrollbar-hide scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {/* First Row */}
            <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4">
              {firstRow.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>

            {/* Second Row */}
            <div className="flex gap-3 sm:gap-4">
              {secondRow.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>

          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1.5 sm:p-2 shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}