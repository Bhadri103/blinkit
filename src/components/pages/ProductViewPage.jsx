import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Clock,
  Plus,
  Minus,
  CheckCircle,
  Package,
} from "lucide-react";
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
} from "../../store/cartSlice";
import ProductCard from "../common/ProductCard";
import { toast } from "react-toastify";

export default function ProductViewPage({ product, onBack, onProductClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find((item) => item.id === product.id);
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const similarProducts = [
    {
      id: 101,
      name: "Aavin Full Cream Milk",
      quantity: "500 ml",
      price: 30,
      image:
        "https://images.pexels.com/photos/7086303/pexels-photo-7086303.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 102,
      name: "Aavin Toned Milk",
      quantity: "500 ml",
      price: 20,
      image:
        "https://images.pexels.com/photos/7086301/pexels-photo-7086301.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 103,
      name: "Aavin blue Magic",
      quantity: "500 ml",
      price: 22,
      image:
        "https://images.pexels.com/photos/5946080/pexels-photo-5946080.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 104,
      name: "Arokya Full Cream",
      quantity: "500 ml",
      price: 38,
      image:
        "https://images.pexels.com/photos/7086303/pexels-photo-7086303.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 105,
      name: "Amul Gold Special",
      quantity: "500 ml",
      price: 35,
      image:
        "https://images.pexels.com/photos/7086301/pexels-photo-7086301.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 106,
      name: "Arokya Toned Milk",
      quantity: "500 ml",
      price: 28,
      image:
        "https://images.pexels.com/photos/5946080/pexels-photo-5946080.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
  ];

  const topProducts = [
    {
      id: 201,
      name: "Aavin Full Cream Milk",
      quantity: "500 ml",
      price: 30,
      image:
        "https://images.pexels.com/photos/7086303/pexels-photo-7086303.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 202,
      name: "Aavin Toned Milk",
      quantity: "500 ml",
      price: 20,
      image:
        "https://images.pexels.com/photos/7086301/pexels-photo-7086301.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 203,
      name: "Arokya Milk",
      quantity: "500 ml",
      price: 38,
      image:
        "https://images.pexels.com/photos/5946080/pexels-photo-5946080.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 204,
      name: "Aavin Premium Cow Milk",
      quantity: "500 ml",
      price: 22,
      image:
        "https://images.pexels.com/photos/7086299/pexels-photo-7086299.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 205,
      name: "Arokya Toned Milk",
      quantity: "500 ml",
      price: 28,
      image:
        "https://images.pexels.com/photos/7086303/pexels-photo-7086303.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
    {
      id: 206,
      name: "Aavin Toned Milk",
      quantity: "500 ml",
      price: 28,
      image:
        "https://images.pexels.com/photos/7086301/pexels-photo-7086301.jpeg?auto=compress&cs=tinysrgb&w=400",
      deliveryTime: "9 MINS",
    },
  ];

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Added to cart!");
  };

  const handleIncrement = () => {
    dispatch(incrementQuantity(product.id));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity(product.id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b z-10 px-4 sm:px-6 py-4">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-900 font-medium"
        >
          ← Back
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 bg-white p-6 rounded-lg shadow-sm">
          {/* Image Gallery */}
          <div>
            <div className="bg-gray-50 rounded-lg p-8 mb-4 flex items-center justify-center">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full max-w-md h-96 object-contain"
              />
            </div>

            <div className="flex gap-3 overflow-x-auto">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden ${
                    selectedImage === index
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600">{product.quantity}</p>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-4">
                <p className="text-3xl font-bold">₹{product.price}</p>
                {product.originalPrice && (
                  <p className="text-xl text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </p>
                )}
              </div>

              <p className="text-sm text-gray-500">(Inclusive of all taxes)</p>
            </div>

            {/* Add to Cart Button */}
            <div className="mb-6">
              {!cartItem ? (
                <button
                  onClick={handleAddToCart}
                  className="w-full sm:w-auto px-8 py-3 rounded-lg text-white text-base font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Add to Cart
                </button>
              ) : (
                <div
                  className="inline-flex items-center gap-4 px-4 py-2 rounded-lg"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <button
                    onClick={handleDecrement}
                    className="text-white hover:opacity-80"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="text-white font-bold text-xl min-w-[30px] text-center">
                    {cartItem.quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="text-white hover:opacity-80"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              )}
            </div>

            {/* Delivery Options */}
            <div className="space-y-4"> 
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-3">Highlights</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Fresh, high-quality {product.category || "milk"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Rich in essential nutrients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Perfect for daily consumption</span>
                  </li>
                </ul>
              </div> 
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-4">Description</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Elevate your daily nutrition with premium quality {product.name}. Crafted for those who appreciate both taste and health, this
            impeccably sourced product is more than just a beverage—it's a wellness choice, perfect for the whole family. Its fresh quality, coupled with
            long shelf life and reliable nutrition, ensures it remains a staple of healthy living, from breakfast smoothies to evening chai.
          </p>
        </div>

        {/* Specifications Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-6">Specifications</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3 text-gray-900">General</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Model Number</span>
                  <span className="font-medium">{product.id}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Model Name</span>
                  <span className="font-medium">{product.name}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Type</span>
                  <span className="font-medium">{product.category || "Dairy"}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Pack Size</span>
                  <span className="font-medium">{product.quantity}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-gray-900">Nutritional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Energy (per 100g)</span>
                  <span className="font-medium">63 kcal</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Protein</span>
                  <span className="font-medium">3.2g</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Fat</span>
                  <span className="font-medium">3.5g</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">Carbohydrates</span>
                  <span className="font-medium">4.8g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-6">Similar products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            {similarProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onClick={() => onProductClick(prod)}
              />
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold mb-6">
            Top 10 products in this category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            {topProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onClick={() => onProductClick(prod)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}