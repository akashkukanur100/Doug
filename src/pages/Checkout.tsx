import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { User, MapPin, CreditCard, Gift, Shield } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { items, totalAmount, discount, appliedCoupon, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    name: user?.name || '',
    street: user?.addresses[0]?.street || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    zipCode: user?.addresses[0]?.zipCode || '',
    country: user?.addresses[0]?.country || 'USA',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const shippingCost = totalAmount > 100 ? 0 : 10;
  const finalTotal = totalAmount - discount + shippingCost;

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    const orderId = Date.now().toString();
    clearCart();
    setIsPlacingOrder(false);
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Shipping */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-emerald-600" />
                Shipping Information
              </h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" value={shippingAddress.name} onChange={(e) => setShippingAddress({...shippingAddress, name: e.target.value})} className="p-3 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Street Address" value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} className="p-3 border border-gray-300 rounded-md md:col-span-2" />
                <input type="text" placeholder="City" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} className="p-3 border border-gray-300 rounded-md" />
                <input type="text" placeholder="State / Province" value={shippingAddress.state} onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})} className="p-3 border border-gray-300 rounded-md" />
                <input type="text" placeholder="ZIP / Postal Code" value={shippingAddress.zipCode} onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})} className="p-3 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Country" value={shippingAddress.country} onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})} className="p-3 border border-gray-300 rounded-md" />
              </form>
            </div>

            {/* Step 2: Payment */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-3 text-emerald-600" />
                Payment Method
              </h2>
              <div className="space-y-4">
                <div onClick={() => setPaymentMethod('card')} className={`p-4 border rounded-lg cursor-pointer ${paymentMethod === 'card' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300'}`}>
                  <h3 className="font-medium">Credit/Debit Card</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <input type="text" placeholder="Card Number" className="p-3 border border-gray-300 rounded-md md:col-span-2" />
                    <input type="text" placeholder="Cardholder Name" className="p-3 border border-gray-300 rounded-md" />
                    <input type="text" placeholder="MM/YY" className="p-3 border border-gray-300 rounded-md" />
                    <input type="text" placeholder="CVC" className="p-3 border border-gray-300 rounded-md" />
                  </div>
                </div>
                <div onClick={() => setPaymentMethod('paypal')} className={`p-4 border rounded-lg cursor-pointer ${paymentMethod === 'paypal' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300'}`}>
                  <h3 className="font-medium">PayPal</h3>
                </div>
                <div onClick={() => setPaymentMethod('cod')} className={`p-4 border rounded-lg cursor-pointer ${paymentMethod === 'cod' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300'}`}>
                  <h3 className="font-medium">Cash on Delivery</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24 border border-gray-200">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.productId} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-md" />
                      <div>
                        <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex justify-between"><span>Subtotal</span><span>${totalAmount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : 'Free'}</span></div>
                {appliedCoupon && <div className="flex justify-between text-green-600"><span>Discount ({appliedCoupon})</span><span>-${discount.toFixed(2)}</span></div>}
                <div className="font-bold text-lg flex justify-between pt-3 border-t"><span>Total</span><span>${finalTotal.toFixed(2)}</span></div>
              </div>
              <Button onClick={handlePlaceOrder} isLoading={isPlacingOrder} size="lg" className="w-full mt-8 bg-green-500 hover:bg-green-600">
                <Shield className="h-5 w-5 mr-2" />
                {isPlacingOrder ? 'Placing Order...' : 'Place Secure Order'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
