import React from 'react';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

const WellnessJourney = () => {
  const handleBeginQuiz = () => {
    alert('Wellness quiz feature coming soon!');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <Sparkles className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Start Your Journey to Natural Wellness
        </h2>
        
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Take our AI-powered quiz to discover which herbal supplements from Bodhi Ficus Tree 
          will enrich your life and support your wellness goals.
        </p>
        
        <Button
          onClick={handleBeginQuiz}
          size="lg"
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Begin Quiz
        </Button>
      </div>
    </section>
  );
};

export default WellnessJourney;