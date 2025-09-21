import React from 'react';
import ProductCard from './ProductCard';
import { mockProducts } from '../mock';

const BestSellingProducts = () => {
  const bestSellers = mockProducts.filter(product => product.category === 'bestseller');

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Best Selling Products
          </h2>
          <p className="text-lg text-gray-600">
            Discover our most loved herbal supplements
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          
          {/* Show trending products to fill the grid if needed */}
          {bestSellers.length < 4 && mockProducts
            .filter(product => product.category === 'trending')
            .slice(0, 4 - bestSellers.length)
            .map((product) => (
              <ProductCard key={`trending-${product.id}`} product={product} />
            ))
          }
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;