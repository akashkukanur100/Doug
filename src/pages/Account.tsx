import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { User, ShoppingBag, MapPin, Heart, Gift, Settings, LogOut } from 'lucide-react';

export const Account: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  if (!user) {
    return <div>Loading...</div>;
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
              <div className="flex items-center space-x-4 mb-6">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
                <div>
                  <h2 className="font-bold text-lg text-gray-800">{user.name}</h2>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                      activeTab === tab.id
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className="h-5 w-5 mr-3" />
                    <span>{tab.label}</span>
                  </button>
                ))}
                <button
                  onClick={logout}
                  className="w-full flex items-center px-4 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Profile Information</h2>
                  <form className="space-y-4">
                    <input type="text" defaultValue={user.name} className="w-full p-3 border border-gray-300 rounded-md" />
                    <input type="email" defaultValue={user.email} className="w-full p-3 border border-gray-300 rounded-md" />
                    <input type="tel" defaultValue={user.phone} className="w-full p-3 border border-gray-300 rounded-md" />
                    <Button>Save Changes</Button>
                  </form>
                </div>
              )}
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Order History</h2>
                  <p className="text-gray-600">No orders found.</p>
                </div>
              )}
              {activeTab === 'addresses' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Manage Addresses</h2>
                  <div className="border border-gray-200 p-4 rounded-md">
                    <h3 className="font-semibold text-gray-700">{user.addresses[0]?.name || 'Primary Address'}</h3>
                    <p className="text-gray-600">{user.addresses[0]?.street}</p>
                    <p className="text-gray-600">{user.addresses[0]?.city}, {user.addresses[0]?.state} {user.addresses[0]?.zipCode}</p>
                  </div>
                </div>
              )}
               {activeTab === 'wishlist' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Wishlist</h2>
                  <p className="text-gray-600">You have {user.wishlist.length} items in your wishlist.</p>
                </div>
              )}
               {activeTab === 'rewards' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Rewards Points</h2>
                  <p className="text-4xl font-bold text-emerald-600">{user.rewardPoints} points</p>
                </div>
              )}
               {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Settings</h2>
                  <p className="text-gray-600">Manage your notification preferences and account settings here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
