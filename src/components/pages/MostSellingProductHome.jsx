  import { useState, useRef, useEffect } from 'react';
  import { ChevronLeft, ChevronRight } from 'lucide-react';
  import ProductCard from '../common/ProductCard';

  export default function MostSellingProductHome({ onProductClick, onSeeAll }) {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const products = [
      {
        id: 1,
        name: 'Aavin Full Cream Milk',
        quantity: '500 ml',
        price: 30,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/74fd997a-d013-46c3-9e6e-3f25dc753d4d.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 2,
        name: 'Aavin Toned Milk',
        quantity: '500 ml',
        price: 20,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/22981f65-b0f9-4400-a886-85e5d4e05f26.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 3,
        name: 'Hatsun Pouch Curd',
        quantity: '400 g',
        price: 40,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/c8369f25-727d-4592-be14-f7218f00c45f.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 4,
        name: 'Modern Sandwich Supreme White Bread',
        quantity: '400 g',
        price: 45,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/271f6199-e991-40a4-8d63-c7a77764be9d.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 5,
        name: 'K.K.P White Eggs (6 pieces)',
        quantity: '6 pieces',
        price: 95,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4ec690dd-145c-43fb-9fbb-1d3a7afdebee.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 6,
        name: 'Modern 100% Whole Wheat Bread (Zero Maida)',
        quantity: '400 g',
        price: 90,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d530857b-40c0-4b59-9edf-c9ff49a7e597.png',
        deliveryTime: '9 MINS',
      },
      {
        id: 7,
        name: 'Arokya Full Cream Milk',
        quantity: '500 ml',
        price: 38,
        image:
          'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/a106e2f5-8973-453f-87a3-53a34fdb5315.png',
        deliveryTime: '9 MINS',
      },
    ];

    const scroll = (direction) => {
      const container = scrollRef.current;
      if (container) {
        const cardWidth = container.querySelector('div')?.offsetWidth || 200;
        const gap = 12; // gap-3 = 12px
        const scrollAmount = direction === 'left' ? -(cardWidth + gap) : (cardWidth + gap);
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

    return (
      <div className="py-4 sm:py-6 lg:py-8  ">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3 sm:mb-4 px-3 sm:px-4 lg:px-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              Most Selling Products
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
              className="flex gap-2 sm:gap-3 lg:gap-4 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="flex-shrink-0 snap-start w-[40%] min-[480px]:w-[30%] sm:w-[28%] md:w-[23%] lg:w-[18%] xl:w-[16%]"
                >
                  <ProductCard 
                    product={product} 
                    onClick={() => onProductClick?.(product)} 
                  />
                </div>
              ))}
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