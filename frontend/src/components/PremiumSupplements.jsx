import React from 'react';
import { Check, Microscope, Leaf, Award, Heart } from 'lucide-react';

const PremiumSupplements = () => {
  const features = [
    {
      icon: Leaf,
      title: "Made with Care",
      description: "From the purest herbs sourced sustainably"
    },
    {
      icon: Award,
      title: "35 Years of Expertise",
      description: "Crafted with decades of herbal knowledge"
    },
    {
      icon: Microscope,
      title: "Lab Tested",
      description: "Every batch tested for purity and potency"
    },
    {
      icon: Heart,
      title: "Quality Assured",
      description: "Commitment to your health and wellness"
    }
  ];

  const benefits = [
    "100% Pure herbal extracts",
    "No artificial additives or preservatives", 
    "Sustainably sourced ingredients",
    "Third-party lab verified",
    "Traditional Ayurvedic formulations"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1734607404574-df50e1839d6d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxoZXJiYWwlMjBzdXBwbGVtZW50c3xlbnwwfHx8fDE3NTg0NTM5OTZ8MA&ixlib=rb-4.1.0&q=85"
                alt="Premium Herbal Supplements"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-xl shadow-lg">
              <p className="text-sm font-medium">Premium Quality</p>
              <p className="text-2xl font-bold">Guaranteed</p>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Premium Herbal Supplements
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Made with care from the purest herbs, crafted with 35 years of expertise. 
                Every product reflects our commitment to quality, purity, and your wellness journey.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                      <IconComponent className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Benefits List */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumSupplements;