import { User, MapPin, Phone, Mail, Edit2, Package, Heart, Settings, LogOut } from 'lucide-react';
import { toast } from 'react-toastify';

export default function MyAccount({ onNavigate, onBack }) {
  const userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 9876543210',
    address: '123 Main Street, Apartment 4B',
    pincode: '560001',
  };

  const handleLogout = () => {
    toast.success('Logged out successfully');
  };

  const menuItems = [
    {
      icon: Package,
      label: 'My Orders',
      onClick: () => onNavigate('orders'),
      color: '#1a4aaa',
    },
    {
      icon: Heart,
      label: 'Wishlist',
      onClick: () => toast.info('Wishlist feature coming soon'),
      color: '#ef4444',
    },
    {
      icon: Settings,
      label: 'Settings',
      onClick: () => toast.info('Settings feature coming soon'),
      color: '#6b7280',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 py-4">
          <button onClick={onBack} className="text-gray-600 hover:text-gray-900 font-medium">
            ← Back
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                {userData.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold mb-1">{userData.name}</h1>
                <p className="text-gray-600">{userData.email}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Edit2 size={20} className="text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Phone className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="font-medium">{userData.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Mail className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-600 mb-1">Email Address</p>
                <p className="font-medium">{userData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg sm:col-span-2">
              <MapPin className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-600 mb-1">Address</p>
                <p className="font-medium">{userData.address}</p>
                <p className="text-sm text-gray-600 mt-1">Pincode: {userData.pincode}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
          <h2 className="text-lg font-bold p-4 border-b">Quick Actions</h2>
          <div className="divide-y">
            {menuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={index}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <IconComponent size={20} style={{ color: item.color }} />
                  </div>
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  <span className="text-gray-400">→</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-white rounded-lg shadow-sm p-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors text-red-600 font-medium"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
