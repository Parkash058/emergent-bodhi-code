import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with email: ${email}`);
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-green-600 to-green-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-500 p-4 rounded-full">
            <Mail className="h-8 w-8 text-white" />
          </div>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Join Our Newsletter
        </h2>
        
        <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
          Stay updated with natural health tips, latest research, exclusive offers, 
          and insights from the world of herbal wellness.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white border-0 text-gray-900 placeholder-gray-500"
            required
          />
          <Button
            type="submit"
            className="bg-green-800 hover:bg-green-900 text-white px-8 py-2 font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;