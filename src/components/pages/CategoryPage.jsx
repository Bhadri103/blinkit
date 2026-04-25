import { useState } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import ProductCard from "../common/ProductCard";

export default function CategoryPage({ onProductClick, onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    "All",
    "Dairy",
    "Bakery",
    "Beverages",
    "Snacks",
    "Meat",
    "Vegetables",
  ];

  const allProducts = [
    {
      id: 1,
      name: "Aavin Full Cream Milk",
      quantity: "500 ml",
      price: 30,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-12/paan-corner_web.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 2,
      name: "Aavin Toned Milk",
      quantity: "500 ml",
      price: 20,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-2_10.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 3,
      name: "Nandini Curd",
      quantity: "400 g",
      price: 40,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-3_9.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 4,
      name: "Modern Sandwich Bread",
      quantity: "4 pieces",
      price: 45,
      category: "Bakery",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-4_9.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 5,
      name: "White Eggs",
      quantity: "6 pieces",
      price: 95,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-5_4.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 6,
      name: "Whole Wheat Bread",
      quantity: "400 g",
      price: 90,
      category: "Bakery",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-6_5.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 7,
      name: "Coca Cola",
      quantity: "750 ml",
      price: 60,
      category: "Beverages",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-7_3.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 8,
      name: "Lays Chips",
      quantity: "52 g",
      price: 20,
      category: "Snacks",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-8_4.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 9,
      name: "Fresh Tomatoes",
      quantity: "1 kg",
      price: 50,
      category: "Vegetables",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-9_3.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 10,
      name: "Chicken Breast",
      quantity: "500 g",
      price: 180,
      category: "Meat",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-10.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 11,
      name: "Fresh Carrots",
      quantity: "500 g",
      price: 35,
      category: "Vegetables",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-11.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 12,
      name: "Orange Juice",
      quantity: "1 L",
      price: 120,
      category: "Beverages",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-12.png",
      deliveryTime: "9 MINS",
    }, {
      id: 1,
      name: "Aavin Full Cream Milk",
      quantity: "500 ml",
      price: 30,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-12/paan-corner_web.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 2,
      name: "Aavin Toned Milk",
      quantity: "500 ml",
      price: 20,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-2_10.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 3,
      name: "Nandini Curd",
      quantity: "400 g",
      price: 40,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-3_9.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 4,
      name: "Modern Sandwich Bread",
      quantity: "4 pieces",
      price: 45,
      category: "Bakery",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-4_9.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 5,
      name: "White Eggs",
      quantity: "6 pieces",
      price: 95,
      category: "Dairy",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-5_4.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 6,
      name: "Whole Wheat Bread",
      quantity: "400 g",
      price: 90,
      category: "Bakery",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-6_5.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 7,
      name: "Coca Cola",
      quantity: "750 ml",
      price: 60,
      category: "Beverages",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-7_3.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 8,
      name: "Lays Chips",
      quantity: "52 g",
      price: 20,
      category: "Snacks",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-8_4.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 9,
      name: "Fresh Tomatoes",
      quantity: "1 kg",
      price: 50,
      category: "Vegetables",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-9_3.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 10,
      name: "Chicken Breast",
      quantity: "500 g",
      price: 180,
      category: "Meat",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-10.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 11,
      name: "Fresh Carrots",
      quantity: "500 g",
      price: 35,
      category: "Vegetables",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-11.png",
      deliveryTime: "9 MINS",
    },
    {
      id: 12,
      name: "Orange Juice",
      quantity: "1 L",
      price: 120,
      category: "Beverages",
      image:
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/layout-engine/2022-11/Slice-12.png",
      deliveryTime: "9 MINS",
    },
  ];

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "low" && product.price < 50) ||
      (priceRange === "medium" && product.price >= 50 && product.price < 100) ||
      (priceRange === "high" && product.price >= 100);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const activeFiltersCount =
    (selectedCategory !== "All" ? 1 : 0) + (priceRange !== "all" ? 1 : 0);

  return (
    <div className="min-h-screen  ">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center gap-1"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              All Products
            </h1>
          </div>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="relative px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2 font-medium shadow-sm"
            >
              <SlidersHorizontal size={20} />
              <span className="hidden sm:inline">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="border-t bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
              <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide pb-1">
                {/* Category Pills */}
                <div className="flex items-center gap-2 flex-shrink-0">
                   <span className="text-xs font-medium text-gray-600">
                    Category:
                  </span>
                  <div className="flex gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                          selectedCategory === cat
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-6 w-px bg-gray-300 flex-shrink-0"></div>

                {/* Price Pills */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-medium text-gray-600">
                    Price:
                  </span>
                  <div className="flex gap-2">
                    {[
                      { label: "All", value: "all" },
                      { label: "<₹50", value: "low" },
                      { label: "₹50-100", value: "medium" },
                      { label: ">₹100", value: "high" },
                    ].map(({ label, value }) => (
                      <button
                        key={value}
                        onClick={() => setPriceRange(value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                          priceRange === value
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear All */}
                {activeFiltersCount > 0 && (
                  <>
                    <div className="h-6 w-px bg-gray-300 flex-shrink-0"></div>
                    <button
                      onClick={() => {
                        setSelectedCategory("All");
                        setPriceRange("all");
                      }}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium flex-shrink-0"
                    >
                      Clear All
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">
              {filteredProducts.length}
            </span>{" "}
            products found
          </p>
          {activeFiltersCount > 0 && (
            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
              {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""}{" "}
              active
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onProductClick(product)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg font-medium mb-2">
              No products found
            </p>
            <p className="text-gray-400 text-sm mb-4">
              Try adjusting your filters or search term
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setPriceRange("all");
              }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
