import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Plus, Minus, Clock, Info, CreditCard, Wallet, Smartphone, ArrowLeft, MapPin, User, Phone } from "lucide-react";
import {
  incrementQuantity,
  decrementQuantity,
  setCartOpen,
  clearCart,
} from "../../store/cartSlice";
import { toast } from "react-toastify";

export default function Cart() {
  const dispatch = useDispatch();
  const { items, isOpen } = useSelector((state) => state.cart);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("");
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: ""
  });

  const handleClose = () => {
    dispatch(setCartOpen(false));
    setShowCheckout(false);
    setSelectedPayment("");
  };

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id));
  };

  const itemsTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryCharge = itemsTotal > 0 ? 25 : 0;
  const handlingCharge = itemsTotal > 0 ? 2 : 0;
  const grandTotal = itemsTotal + deliveryCharge + handlingCharge;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleProceed = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setShowCheckout(true);
  };

  const handleBackToCart = () => {
    setShowCheckout(false);
  };

  const handleInputChange = (field, value) => {
    setDeliveryInfo(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = () => {
    if (!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.pincode) {
      toast.error("Please fill all delivery details");
      return;
    }
    if (!selectedPayment) {
      toast.error("Please select a payment method");
      return;
    }
    
    toast.success(`Order placed successfully! Payment via ${selectedPayment}`);
    dispatch(clearCart());
    handleClose();
    setDeliveryInfo({ name: "", phone: "", address: "", pincode: "" });
    setSelectedPayment("");
  };

  const paymentMethods = [
    { id: "upi", name: "UPI", icon: Smartphone, desc: "Google Pay, PhonePe, Paytm" },
    { id: "card", name: "Credit/Debit Card", icon: CreditCard, desc: "Visa, Mastercard, Rupay" },
    { id: "wallet", name: "Wallet", icon: Wallet, desc: "Paytm, Amazon Pay" },
    { id: "cod", name: "Cash on Delivery", icon: Wallet, desc: "Pay when you receive" }
  ];

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={handleClose}
      />

      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          {showCheckout && (
            <button
              onClick={handleBackToCart}
              className="text-gray-600 hover:text-gray-800 mr-2"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          <h2 className="text-xl font-bold">
            {showCheckout ? "Checkout" : "My Cart"}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart View */}
        {!showCheckout && (
          <>
            {items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 text-sm">Add items to get started</p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-4 bg-green-50 border-b">
                  <div className="flex items-center gap-2">
                    <Clock className="text-green-600" size={20} />
                    <div>
                      <h3 className="font-medium">Delivery in 9 minutes</h3>
                      <p className="text-sm text-gray-600">
                        Shipment of {totalItems} item{totalItems > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3 pb-4 border-b">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-contain bg-gray-50 rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-sm mb-1">{item.name}</h3>
                          <p className="text-xs text-gray-500 mb-2">
                            {item.quantity}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="font-bold">₹{item.price}</p>
                            <div
                              className="flex items-center gap-2 px-2 py-1 rounded-lg"
                              style={{ backgroundColor: "var(--color-success)" }}
                            >
                              <button
                                onClick={() => handleDecrement(item.id)}
                                className="text-white hover:opacity-80"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="text-white font-medium min-w-[20px] text-center text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleIncrement(item.id)}
                                className="text-white hover:opacity-80"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t bg-white">
                  <div className="p-4">
                    <h3 className="font-bold mb-3">Bill details</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <span>Items total</span>
                        </div>
                        <span>₹{itemsTotal}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <span>Delivery charge</span>
                          <Info size={14} className="text-gray-400" />
                        </div>
                        <span>₹{deliveryCharge}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <span>Handling charge</span>
                          <Info size={14} className="text-gray-400" />
                        </div>
                        <span>₹{handlingCharge}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between font-bold text-lg pt-3 border-t">
                      <span>Grand total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>

                  <div className="p-4 border-t">
                    <button
                      onClick={handleProceed}
                      className="w-full py-4 rounded-lg text-white font-bold text-md hover:opacity-90 transition-opacity flex items-center justify-between px-6"
                      style={{ backgroundColor: "var(--color-success)" }}
                    >
                      <span>₹{grandTotal}</span>
                      <span>TOTAL</span>
                      <span>Proceed</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* Checkout View */}
        {showCheckout && (
          <div className="flex-1 overflow-y-auto">
            {/* Delivery Details */}
            <div className="p-4 border-b">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-green-600" />
                Delivery Details
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                    <User size={16} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={deliveryInfo.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                    <Phone size={16} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={deliveryInfo.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                    <MapPin size={16} />
                    Delivery Address
                  </label>
                  <textarea
                    value={deliveryInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter complete address"
                    rows={3}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    value={deliveryInfo.pincode}
                    onChange={(e) => handleInputChange("pincode", e.target.value)}
                    placeholder="Enter pincode"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="p-4 border-b bg-gray-50">
              <h3 className="font-bold mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Items ({totalItems})</span>
                  <span>₹{itemsTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>₹{deliveryCharge}</span>
                </div>
                <div className="flex justify-between">
                  <span>Handling</span>
                  <span>₹{handlingCharge}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="p-4">
              <h3 className="font-bold mb-4">Select Payment Method</h3>
              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                        selectedPayment === method.id
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          selectedPayment === method.id ? "bg-green-100" : "bg-gray-100"
                        }`}>
                          <Icon size={20} className={
                            selectedPayment === method.id ? "text-green-600" : "text-gray-600"
                          } />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{method.name}</h4>
                          <p className="text-xs text-gray-500">{method.desc}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedPayment === method.id
                            ? "border-green-500 bg-green-500"
                            : "border-gray-300"
                        }`}>
                          {selectedPayment === method.id && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Place Order Button */}
            <div className="p-4 border-t bg-white sticky bottom-0">
              <button
                onClick={handlePlaceOrder}
                className="w-full py-4 rounded-lg text-white font-bold text-md hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "var(--color-success)" }}
              >
                Place Order • ₹{grandTotal}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}