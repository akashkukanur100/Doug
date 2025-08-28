import React, { useState } from 'react';
import { Sparkles, Wand2, Brain, TrendingUp, Target, Zap, Upload, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const AIStudio: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState('recommendations');
  const [isGenerating, setIsGenerating] = useState(false);

  const aiFeatures = [
    {
      id: 'recommendations',
      title: 'Smart Recommendations',
      description: 'AI-powered product recommendations based on user behavior',
      icon: Brain
    },
    {
      id: 'personalization',
      title: 'Personalization Engine',
      description: 'Customize shopping experience for each user',
      icon: Target
    },
    {
      id: 'trends',
      title: 'Trend Analysis',
      description: 'Predict upcoming trends and popular products',
      icon: TrendingUp
    },
    {
      id: 'content',
      title: 'Content Generation',
      description: 'Generate product descriptions and marketing content',
      icon: Wand2
    }
  ];

  const handleGenerateRecommendations = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-purple-600 mr-2" />
              <h1 className="text-4xl font-bold text-gray-900">AI Studio</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Harness the power of artificial intelligence to optimize your shopping experience
            </p>
            <Badge variant="success" className="mt-4">
              Beta Access
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Feature Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {aiFeatures.map((feature) => (
            <motion.button
              key={feature.id}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFeature(feature.id)}
              className={`p-6 rounded-lg text-left transition-all ${
                activeFeature === feature.id
                  ? 'bg-purple-100 border-2 border-purple-500 shadow-lg'
                  : 'bg-white border border-gray-200 hover:shadow-md'
              }`}
            >
              <feature.icon
                className={`h-8 w-8 mb-4 ${
                  activeFeature === feature.id ? 'text-purple-600' : 'text-gray-600'
                }`}
              />
              <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.button>
          ))}
        </div>

        {/* Feature Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {activeFeature === 'recommendations' && (
            <div className="p-8">
              <div className="flex items-center mb-6">
                <Brain className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold">Smart Recommendations Engine</h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">How It Works</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-xs font-bold text-purple-600">1</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Data Collection</h4>
                        <p className="text-sm text-gray-600">Analyze user behavior, preferences, and purchase history</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-xs font-bold text-purple-600">2</span>
                      </div>
                      <div>
                        <h4 className="font-medium">AI Processing</h4>
                        <p className="text-sm text-gray-600">Machine learning algorithms process patterns and similarities</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-xs font-bold text-purple-600">3</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Personalized Results</h4>
                        <p className="text-sm text-gray-600">Generate tailored product recommendations for each user</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Click-through Rate</span>
                        <span className="text-sm font-bold">24.3%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '24.3%' }}></div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Conversion Rate</span>
                        <span className="text-sm font-bold">8.7%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '8.7%' }}></div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Revenue Impact</span>
                        <span className="text-sm font-bold">+15.2%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15.2%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">Generate New Recommendations</h3>
                    <p className="text-sm text-gray-600">Update AI recommendations based on latest user data</p>
                  </div>
                  <Button
                    onClick={handleGenerateRecommendations}
                    isLoading={isGenerating}
                    className="flex items-center"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    {isGenerating ? 'Generating...' : 'Generate'}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeFeature === 'personalization' && (
            <div className="p-8">
              <div className="flex items-center mb-6">
                <Target className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold">Personalization Engine</h2>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                    <h3 className="font-semibold text-blue-900 mb-2">User Segmentation</h3>
                    <p className="text-sm text-blue-700">Categorize users based on behavior patterns</p>
                    <div className="mt-4">
                      <span className="text-2xl font-bold text-blue-900">15</span>
                      <span className="text-sm text-blue-700 ml-1">segments</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                    <h3 className="font-semibold text-green-900 mb-2">Dynamic Content</h3>
                    <p className="text-sm text-green-700">Customize homepage and product displays</p>
                    <div className="mt-4">
                      <span className="text-2xl font-bold text-green-900">89%</span>
                      <span className="text-sm text-green-700 ml-1">satisfaction</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                    <h3 className="font-semibold text-purple-900 mb-2">Real-time Adaptation</h3>
                    <p className="text-sm text-purple-700">Adjust recommendations as users browse</p>
                    <div className="mt-4">
                      <span className="text-2xl font-bold text-purple-900">2.3s</span>
                      <span className="text-sm text-purple-700 ml-1">avg response</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4">Personalization Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Homepage Customization</span>
                      <Badge variant="success">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Product Recommendations</span>
                      <Badge variant="success">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Price Optimization</span>
                      <Badge variant="warning">Testing</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Email Personalization</span>
                      <Badge variant="secondary">Coming Soon</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeFeature === 'trends' && (
            <div className="p-8">
              <div className="flex items-center mb-6">
                <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold">Trend Analysis</h2>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Trending Categories</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <span className="font-medium">Electronics</span>
                        <Badge variant="success">↗ 45%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium">Fashion</span>
                        <Badge variant="secondary">↗ 32%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <span className="font-medium">Home & Garden</span>
                        <Badge variant="warning">↗ 18%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <span className="font-medium">Books</span>
                        <Badge variant="error">↓ 12%</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Predicted Trends</h3>
                    <div className="space-y-4">
                      <div className="p-4 border border-purple-200 rounded-lg bg-purple-50">
                        <h4 className="font-medium text-purple-900">Sustainable Products</h4>
                        <p className="text-sm text-purple-700 mt-1">Expected 60% growth in next quarter</p>
                        <div className="flex items-center mt-2">
                          <span className="text-xs text-purple-600">Confidence: 87%</span>
                        </div>
                      </div>
                      <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                        <h4 className="font-medium text-blue-900">Smart Home Devices</h4>
                        <p className="text-sm text-blue-700 mt-1">Rising demand predicted for IoT products</p>
                        <div className="flex items-center mt-2">
                          <span className="text-xs text-blue-600">Confidence: 92%</span>
                        </div>
                      </div>
                      <div className="p-4 border border-green-200 rounded-lg bg-green-50">
                        <h4 className="font-medium text-green-900">Fitness Equipment</h4>
                        <p className="text-sm text-green-700 mt-1">Seasonal spike expected in January</p>
                        <div className="flex items-center mt-2">
                          <span className="text-xs text-green-600">Confidence: 78%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeFeature === 'content' && (
            <div className="p-8">
              <div className="flex items-center mb-6">
                <Wand2 className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold">Content Generation</h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Generate Product Description</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter product name..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Key Features
                      </label>
                      <textarea
                        placeholder="List key features..."
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Audience
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500">
                        <option>General</option>
                        <option>Tech Enthusiasts</option>
                        <option>Fashion Forward</option>
                        <option>Budget Conscious</option>
                        <option>Premium Buyers</option>
                      </select>
                    </div>
                    <Button className="w-full">
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate Description
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Bulk Content Tools</h3>
                  <div className="space-y-4">
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium mb-2">CSV Upload</h4>
                      <p className="text-sm text-gray-600 mb-3">Upload product data and generate descriptions in bulk</p>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload CSV
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Template
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium mb-2">SEO Optimization</h4>
                      <p className="text-sm text-gray-600 mb-3">Generate SEO-friendly titles and meta descriptions</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Generate SEO Content
                      </Button>
                    </div>

                    <div className="p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium mb-2">Multilingual Content</h4>
                      <p className="text-sm text-gray-600 mb-3">Translate content to multiple languages</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Enable Translation
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
