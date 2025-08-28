import React from 'react';
import { useParams } from 'react-router-dom';
import { Package, Truck, Home, CheckCircle } from 'lucide-react';

export const OrderTracking: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();

  const statuses = [
    { name: 'Order Placed', icon: Package, completed: true, date: 'Jan 20, 2025' },
    { name: 'Packed', icon: Package, completed: true, date: 'Jan 21, 2025' },
    { name: 'Shipped', icon: Truck, completed: true, date: 'Jan 21, 2025' },
    { name: 'Out for Delivery', icon: Truck, completed: false, date: 'Jan 23, 2025' },
    { name: 'Delivered', icon: Home, completed: false, date: 'Jan 23, 2025' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Tracking</h1>
          <p className="text-gray-600 mb-8">Order ID: <span className="font-medium text-blue-600">#{orderId}</span></p>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-200" />
            
            <div className="space-y-12">
              {statuses.map((status, index) => (
                <div key={index} className="relative flex items-start space-x-6">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${status.completed ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {status.completed ? <CheckCircle className="h-6 w-6" /> : <status.icon className="h-6 w-6" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{status.name}</h3>
                    <p className="text-sm text-gray-500">{status.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t">
            <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
            <p className="text-gray-600">
              John Doe<br />
              123 Main Street<br />
              New York, NY 10001<br />
              USA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
