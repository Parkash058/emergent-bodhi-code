import React from 'react';
import { Button } from './ui/button';

const HumanConnection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.pexels.com/photos/348689/pexels-photo-348689.jpeg')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-2xl p-8 md:p-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            The Bodhi Ficus Tree Farm
          </h2>
          
          <p className="text-2xl md:text-3xl text-green-300 font-semibold mb-8">
            Wellness Grows Here with You
          </p>
          
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Every family deserves access to pure, natural wellness solutions. 
            From our farm to your family, we're committed to growing health together.
          </p>
          
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Explore More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HumanConnection;