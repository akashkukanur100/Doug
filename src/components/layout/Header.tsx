import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, Zap, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { currentUser } from '../../data/mockData';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-orange-500 text-white py-2">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            🎉 Flash Sale: Up to 70% off on selected items! 
            <Link to="/flash-sale" className="ml-2 underline hover:no-underline">
              Shop Now
            </Link>
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-gray-900">ShopAI</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-emerald-600 text-white px-4 py-1.5 rounded-md hover:bg-emerald-700 transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Rewards Points */}
            <Link to="/rewards" className="hidden md:flex items-center space-x-1 text-sm text-gray-600 hover:text-emerald-600">
              <Gift className="h-4 w-4" />
              <span>{currentUser.rewardPoints.toLocaleString()} pts</span>
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-emerald-600">
              <Heart className="h-6 w-6" />
              {currentUser.wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {currentUser.wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-emerald-600">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </Link>

            {/* User Account */}
            <Link to="/account" className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-emerald-600">
              <User className="h-6 w-6" />
              <span className="text-sm">{currentUser.name}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:block border-t border-gray-200 py-4">
          <div className="flex items-center space-x-8">
            <Link to="/categories" className="text-gray-700 hover:text-emerald-600 font-medium">Categories</Link>
            <Link to="/new-arrivals" className="text-gray-700 hover:text-emerald-600 font-medium">New Arrivals</Link>
            <Link to="/trending" className="text-gray-700 hover:text-emerald-600 font-medium">Trending</Link>
            <Link to="/flash-sale" className="text-red-600 hover:text-red-700 font-medium">Flash Sale</Link>
            <Link to="/ai-studio" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center">
              <Zap className="h-4 w-4 mr-1" />
              AI Studio
            </Link>
            <Link to="/membership" className="text-yellow-600 hover:text-yellow-700 font-medium">Premium</Link>
          </div>
        </nav>

        {/* Mobile Search */}
        <div className="md:hidden py-4 border-t border-gray-200">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link to="/categories" className="block text-gray-700 hover:text-emerald-600 font-medium">Categories</Link>
              <Link to="/new-arrivals" className="block text-gray-700 hover:text-emerald-600 font-medium">New Arrivals</Link>
              <Link to="/trending" className="block text-gray-700 hover:text-emerald-600 font-medium">Trending</Link>
              <Link to="/flash-sale" className="block text-red-600 hover:text-red-700 font-medium">Flash Sale</Link>
              <Link to="/ai-studio" className="block text-emerald-600 hover:text-emerald-700 font-medium">AI Studio</Link>
              <Link to="/membership" className="block text-yellow-600 hover:text-yellow-700 font-medium">Premium</Link>
              <Link to="/rewards" className="block text-gray-700 hover:text-emerald-600 font-medium">Rewards ({currentUser.rewardPoints} pts)</Link>
              <Link to="/account" className="block text-gray-700 hover:text-emerald-600 font-medium">My Account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
