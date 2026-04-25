import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Search,
  ShoppingCart,
  User,
  MapPin,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { toggleCart } from "../../store/cartSlice";

import ecomlogo from "../../image/ecom-logo.png";
export default function Header({ onNavigate, onLoginClick, onRegisterClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showMenu, setShowMenu] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCartClick = () => {
    dispatch(toggleCart());
  };

  const handleLoginClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof onLoginClick === "function") {
      onLoginClick();
    }
    setShowAccountDropdown(false);
  };

  // Header.jsx
  const handleRegisterClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    console.log(
      "Header: register clicked; onRegisterClick present?",
      typeof onRegisterClick
    );
    if (typeof onRegisterClick === "function") onRegisterClick();
    setShowAccountDropdown(false);
  };

  const toggleAccountDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowAccountDropdown(!showAccountDropdown);
  };

  return (
    <header className="bg-white border-b sticky top-0 z-30">
      <div className="px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <img
            src={ecomlogo}
            onClick={() => onNavigate && onNavigate("home")}
            alt="Shopping"
            className="w-60 object-cover"
          />
          <button
            type="button"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 transition-colors"
          >
            <div className="text-left">
              <p className="text-md text-black font-bold">Category</p>
              <p className="text-sm text-gray-500 flex items-center gap-1">
                Filter by Category
                <ChevronDown size={14} />
              </p>
            </div>
          </button>

          <div className="hidden lg:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder='Search "chocolate"'
                className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-gray-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Account Dropdown */}
            <div className="hidden sm:block relative">
              <button
                type="button"
                onClick={toggleAccountDropdown}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium hover:bg-gray-50 rounded-lg transition-colors"
              >
                <span>Account</span>
                <ChevronDown size={16} />
              </button>

              {showAccountDropdown && (
                <>
                  {/* Backdrop to close dropdown */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowAccountDropdown(false)}
                  />

                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                    <button
                      type="button"
                      onClick={handleLoginClick}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={handleRegisterClick}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      Sign Up
                    </button>
                    <hr className="my-2" />
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate && onNavigate("orders");
                        setShowAccountDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      My Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate && onNavigate("profile");
                        setShowAccountDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      My Profile
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleCartClick}
              className="relative px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="sm:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {showMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className="lg:hidden mt-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder='Search "chocolate"'
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 bg-gray-50"
            />
          </div>
        </div>
      </div>

      {showMenu && (
        <div className="sm:hidden border-t bg-white">
          <div className="px-4 py-3 space-y-2">
            <button
              type="button"
              onClick={() => {
                onNavigate && onNavigate("account");
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <User size={20} />
              <span>My Account</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate && onNavigate("orders");
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ShoppingCart size={20} />
              <span>My Orders</span>
            </button>
            <button
              type="button"
              onClick={() => {
                handleLoginClick({
                  preventDefault: () => {},
                  stopPropagation: () => {},
                });
                setShowMenu(false);
              }}
              className="w-full px-4 py-3 text-white font-medium rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
