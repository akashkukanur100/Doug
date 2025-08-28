import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Truck, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

export const OrderConfirmation: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center max-w-2xl"
      >
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank you for your order!</h1>
        <p className="text-gray-600 mb-6">
          Your order has been placed successfully. A confirmation email has been sent to your address.
        </p>
        <div className="bg-gray-100 rounded-lg p-4 mb-8">
          <p className="text-lg font-semibold">
            Order ID: <span className="text-blue-600">#{orderId}</span>
          </p>
        </div>
        <p className="mb-8">
          Estimated Delivery: <span className="font-medium">{new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link to={`/order-tracking/${orderId}`}>
            <Button size="lg" className="w-full md:w-auto">
              <Truck className="h-5 w-5 mr-2" />
              Track Your Order
            </Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" size="lg" className="w-full md:w-auto">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
