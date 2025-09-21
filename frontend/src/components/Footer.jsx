import React from 'react';
import { Separator } from './ui/separator';
import { Facebook, Instagram, Youtube, Linkedin, Leaf, Shield, Award } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Shop', href: '#shop' },
    { name: 'Learn', href: '#learn' },
    { name: 'Research', href: '#research' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Shipping Info', href: '#shipping' },
    { name: 'Returns', href: '#returns' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  const trustBadges = [
    { icon: Leaf, text: '100% Organic' },
    { icon: Shield, text: 'Lab Tested' },
    { icon: Award, text: 'GMP Certified' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-green-400 mb-2">
                Bodhi Ficus Tree
              </h3>
              <p className="text-sm text-gray-300">Worldwide Pvt Ltd</p>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Committed to delivering the finest herbal supplements on Earth, 
              grown with 35+ years of expertise in sustainable farming practices.
            </p>
            
            {/* Trust Badges */}
            <div className="space-y-2">
              {trustBadges.map((badge, index) => {
                const IconComponent = badge.icon;
                return (
                  <div key={index} className="flex items-center space-x-2">
                    <IconComponent className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-300">{badge.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Policies</h4>
            <ul className="space-y-2">
              {policies.map((policy) => (
                <li key={policy.name}>
                  <a
                    href={policy.href}
                    className="text-gray-400 hover:text-green-400 transition-colors duration-200"
                  >
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Connect With Us</h4>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Email: info@bodhificus.com
              </p>
              <p className="text-gray-400 text-sm">
                Phone: +91 (0) 123 456 7890
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4 pt-2">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="text-gray-400 hover:text-green-400 transition-colors duration-200"
                      aria-label={social.label}
                    >
                      <IconComponent className="h-6 w-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Bodhi Ficus Tree Worldwide Pvt Ltd. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Made with</span>
              <Leaf className="h-4 w-4 text-green-400" />
              <span>for your wellness</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;