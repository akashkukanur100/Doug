import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { products } from '../data/mockData';
import { Product } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';

export const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (query) {
      // Search products by name, category, brand, and tags
      const results = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
      
      setSearchResults(results);

      // Generate search suggestions
      const allTerms = products.flatMap(p => [
        p.name,
        p.category,
        p.brand,
        ...p.tags
      ]);
      
      const uniqueTerms = [...new Set(allTerms)]
        .filter(term => term.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5);
      
      setSuggestions(uniqueTerms);
    }
  }, [query]);

  if (!query) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Search Products</h2>
          <p className="text-gray-600">Enter a search term to find products</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Results for "{query}"
          </h1>
          <p className="text-gray-600">
            Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Search Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-8 p-4 bg-white rounded-lg shadow-sm">
            <h3 className="font-medium mb-3">Related Searches:</h3>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = `/search?q=${encodeURIComponent(suggestion)}`}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any products matching "{query}". Try adjusting your search terms.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Search Tips:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Check your spelling</li>
                  <li>• Use more general terms</li>
                  <li>• Try different keywords</li>
                </ul>
              </div>
              <Button onClick={() => window.location.href = '/shop'}>
                Browse All Products
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
