import React from 'react';
import { Leaf, Shield, Award, Recycle, FlaskConical } from 'lucide-react';
import { certifications } from '../mock';

const iconMap = {
  Leaf,
  Shield,
  Award,
  Recycle,
  FlaskConical
};

const Certifications = () => {
  return (
    <section className="py-12 bg-green-50 border-t border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {certifications.map((cert, index) => {
            const IconComponent = iconMap[cert.icon];
            return (
              <div key={index} className="flex items-center space-x-3 text-green-700">
                <div className="bg-green-100 p-2 rounded-full">
                  <IconComponent className="h-6 w-6" />
                </div>
                <span className="font-semibold text-sm md:text-base">
                  {cert.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;