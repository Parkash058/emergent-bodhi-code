import React from 'react';
import { companyStats } from '../mock';

const OurPromise = () => {
  const stats = [
    {
      number: companyStats.yearsOfExperience,
      label: "Years of Research",
      suffix: "+"
    },
    {
      number: companyStats.acresOfLand,
      label: "Acres of Land",
      suffix: ""
    },
    {
      number: companyStats.partneredFarmers,
      label: "Partnered Farmers",
      suffix: "+"
    },
    {
      number: companyStats.organicPercent,
      label: "Organic Products",
      suffix: "%"
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1589923188900-85dae523342b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxvcmdhbmljJTIwZmFybXxlbnwwfHx8fDE3NTg0NTQwMDF8MA&ixlib=rb-4.1.0&q=85')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Promise
          </h2>
          <p className="text-2xl md:text-3xl text-green-300 font-semibold">
            The Finest Herbal Supplements on Earth
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index} className="bg-black bg-opacity-30 backdrop-blur-sm rounded-xl p-6 border border-green-400/20">
              <div className="text-3xl md:text-4xl font-bold text-green-300 mb-2">
                {stat.number}{stat.suffix}
              </div>
              <div className="text-sm md:text-base text-green-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-green-100 max-w-3xl mx-auto leading-relaxed">
            Our commitment extends beyond creating exceptional herbal supplements. We nurture the earth, 
            support farming communities, and deliver products that honor both ancient wisdom and modern science.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurPromise;