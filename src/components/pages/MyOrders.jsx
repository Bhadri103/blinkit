import { Clock, CheckCircle, Package, X } from 'lucide-react';

export default function MyOrders({ onBack, onProductClick }) {
  const orders = [
    {
      id: 'ORD001',
      date: '2025-11-12',
      status: 'delivered',
      total: 230,
      items: [
        {
          id: 1,
          name: 'Aavin Full Cream Milk',
          quantity: '500 ml',
          price: 30,
          qty: 2,
          image: 'https://images.pexels.com/photos/7086303/pexels-photo-7086303.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
        {
          id: 2,
          name: 'Modern Sandwich Bread',
          quantity: '4 pieces',
          price: 45,
          qty: 1,
          image: 'https://images.pexels.com/photos/209449/pexels-photo-209449.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
        {
          id: 3,
          name: 'White Eggs',
          quantity: '6 pieces',
          price: 95,
          qty: 1,
          image: 'https://images.pexels.com/photos/4022090/pexels-photo-4022090.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
      ],
    },
    {
      id: 'ORD002',
      date: '2025-11-11',
      status: 'in-transit',
      total: 180,
      items: [
        {
          id: 4,
          name: 'Nandini Curd',
          quantity: '400 g',
          price: 40,
          qty: 2,
          image: 'https://images.pexels.com/photos/7086299/pexels-photo-7086299.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
        {
          id: 5,
          name: 'Whole Wheat Bread',
          quantity: '400 g',
          price: 90,
          qty: 1,
          image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
      ],
    },
    {
      id: 'ORD003',
      date: '2025-11-10',
      status: 'cancelled',
      total: 120,
      items: [
        {
          id: 6,
          name: 'Coca Cola',
          quantity: '750 ml',
          price: 60,
          qty: 2,
          image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
      ],
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="text-blue-500" size={24} />;
      case 'in-transit':
        return <Clock className="text-blue-500" size={24} />;
      case 'cancelled':
        return <X className="text-red-500" size={24} />;
      default:
        return <Package className="text-gray-500" size={24} />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return { text: 'Delivered', color: 'text-blue-600', bg: 'bg-blue-50' };
      case 'in-transit':
        return { text: 'In Transit', color: 'text-blue-600', bg: 'bg-blue-50' };
      case 'cancelled':
        return { text: 'Cancelled', color: 'text-red-600', bg: 'bg-red-50' };
      default:
        return { text: 'Processing', color: 'text-gray-600', bg: 'bg-gray-50' };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 py-4">
          <button onClick={onBack} className="text-gray-600 hover:text-gray-900 font-medium mb-3">
            ← Back
          </button>
          <h1 className="text-2xl font-bold">My Orders</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Package size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium mb-2">No orders yet</h3>
            <p className="text-gray-600">Start shopping to see your orders here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const statusInfo = getStatusText(order.status);
              return (
                <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(order.status)}
                      <div>
                        <p className="font-bold">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.bg} ${statusInfo.color}`}
                    >
                      {statusInfo.text}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="space-y-3 mb-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-contain bg-gray-50 rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                            <p className="text-xs text-gray-500 mb-1">{item.quantity}</p>
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium">₹{item.price} × {item.qty}</p>
                              <p className="font-bold">₹{item.price * item.qty}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-3 flex items-center justify-between">
                      <span className="font-medium">Total Amount</span>
                      <span className="text-xl font-bold">₹{order.total}</span>
                    </div>

                    {order.status === 'delivered' && (
                      <button
                        className="w-full mt-4 py-2 border rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                      >
                        Reorder
                      </button>
                    )}

                    {order.status === 'in-transit' && (
                      <button
                        className="w-full mt-4 py-2 rounded-lg font-medium text-white hover:opacity-90 transition-opacity"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      >
                        Track Order
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
