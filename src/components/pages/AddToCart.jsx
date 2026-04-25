import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { toast } from 'react-toastify';

export default function AddToCart({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success('Added to cart!');
  };

  return (
    <button
      onClick={handleAddToCart}
      className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
      style={{ backgroundColor: 'var(--color-success)' }}
    >
      Add to Cart
    </button>
  );
}
