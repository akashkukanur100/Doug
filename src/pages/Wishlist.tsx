import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { products } from '../data/mockData';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';
import { HeartCrack, ShoppingCart } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { addToCart } = useCart();

  const wishlistProducts = user ? products.filter(p => user.wishlist.includes(p.id)) : [];

  const handleRemoveFromWishlist = (productId: string) => {
    if (user) {
      updateUser({ wishlist: user.wishlist.filter(id => id !== productId) });
    }
  };

  const handleAddToCart = (productId: string) => {
    addToCart(productId);
    handleRemoveFromWishlist(productId);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Please log in to see your wishlist.</h2>
        <Link to="/login">
          <Button>Login</Button>
        </Link>
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <HeartCrack className="h-24 w-24 mx-auto text-gray-300 mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
        <p className="text-gray-600 mb-8">Explore our products and add your favorites to your wishlist.</p>
        <Link to="/shop">
          <Button size="lg">Discover Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Wishlist</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistProducts.map(product => (
            <div key={product.id} className="relative group">
              <ProductCard
                product={product}
                isWishlisted={true}
                onWishlistToggle={() => handleRemoveFromWishlist(product.id)}
                onQuickAdd={() => handleAddToCart(product.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
