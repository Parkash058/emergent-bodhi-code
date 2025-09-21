import React from 'react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import ProductCard from './ProductCard';
import { mockProducts } from '../mock';

const TrendingProducts = () => {
  const trendingProducts = mockProducts.filter(product => product.category === 'trending');

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trending Natural Supplements
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            For Overall Wellness
          </p>
          <Button 
            variant="outline" 
            className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
          >
            View All
          </Button>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          <Carousel className="w-full max-w-6xl mx-auto">
            <CarouselContent className="-ml-2 md:-ml-4">
              {trendingProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 -ml-6 bg-white border-green-200 text-green-600 hover:bg-green-50" />
            <CarouselNext className="right-0 -mr-6 bg-white border-green-200 text-green-600 hover:bg-green-50" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;