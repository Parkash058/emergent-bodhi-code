import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';

const ProductCard = ({ product, onAddToBag }) => {
  const handleAddToBag = () => {
    // Mock functionality - shows success message
    alert(`Added ${product.name} to bag!`);
    if (onAddToBag) onAddToBag(product);
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border border-green-100">
      <div className="aspect-square overflow-hidden rounded-t-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {product.description}
        </p>
        <p className="text-xl font-bold text-green-700">
          {product.price}
        </p>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button
          onClick={handleAddToBag}
          className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-300 transform hover:scale-105"
        >
          Add to Bag
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;