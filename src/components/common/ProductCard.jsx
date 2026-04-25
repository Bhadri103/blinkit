import { useDispatch, useSelector } from 'react-redux';
import { Clock, Plus, Minus } from 'lucide-react';
import { addToCart, incrementQuantity, decrementQuantity } from '../../store/cartSlice';
import { toast } from 'react-toastify';

export default function ProductCard({ product, onClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success('Added to cart!');
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    dispatch(incrementQuantity(product.id));
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    dispatch(decrementQuantity(product.id));
  };

  return (
    <div
      onClick={onClick}
      className="bg-white-50 rounded-xl border border-gray-200 p-3 cursor-pointer flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1"
      // className="bg-blue-50 rounded-xl border border-gray-200 p-3 cursor-pointer flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative mb-3 rounded-lg overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-36 object-cover rounded-lg"
        />
        {product.deliveryTime && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1 text-xs shadow-sm">
            <Clock size={12} className="text-gray-600" />
            <span className="font-semibold text-gray-700">{product.deliveryTime}</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-grow flex flex-col">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2 text-gray-800">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{product.quantity}</p>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="font-bold text-base text-gray-900">₹{product.price}</p>
            {product.originalPrice && (
              <p className="text-xs text-gray-400 line-through">
                ₹{product.originalPrice}
              </p>
            )}
          </div>

          {!cartItem ? (
            <button
              onClick={handleAddToCart}
              className="px-6 py-2 rounded-lg bg-white border-2 border-blue-600 text-blue-600 font-bold text-sm hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-600 border-2 border-blue-600">
              <button
                onClick={handleDecrement}
                className="text-white hover:scale-110 transition-transform"
              >
                <Minus size={16} strokeWidth={3} />
              </button>
              <span className="text-white font-bold min-w-[20px] text-center">
                {cartItem.quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="text-white hover:scale-110 transition-transform"
              >
                <Plus size={16} strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}