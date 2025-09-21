import React from 'react';

const FarmSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 50, 0, 0.6), rgba(0, 50, 0, 0.6)), url('https://images.unsplash.com/photo-1529313780224-1a12b68bed16?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxvcmdhbmljJTIwZmFybXxlbnwwfHx8fDE3NTg0NTQwMDF8MA&ixlib=rb-4.1.0&q=85')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Herbs Rooted in the 
          <br />
          <span className="text-green-300">Healthiest Soil</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto leading-relaxed">
          Our commitment to sustainable farming practices ensures that every herb is cultivated 
          in nutrient-rich, pesticide-free soil, delivering the purest supplements nature can provide.
        </p>
      </div>
    </section>
  );
};

export default FarmSection;