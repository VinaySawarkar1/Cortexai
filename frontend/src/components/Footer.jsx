import React from 'react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight 
} from 'lucide-react';
import logo from '../images/logo.png';

const Footer = () => {
  // Helper function to determine if link is internal
  const isInternalLink = (href) => href.startsWith('/') && !href.startsWith('//');
  
  const productLinks = [
    { name: 'AI-based CRM', href: '/products/crm' },
    { name: 'ERP Solutions', href: '/products/erp' },
    { name: 'Mail Automation', href: '/products/mail-automation' },
    { name: 'HR Management', href: '/products/hr-management' },
    { name: 'Operation Management', href: '/products/operation-management' }
  ];

  const solutionLinks = [
    { name: 'Website Development', href: '/services/web-development' },
    { name: 'System Development', href: '/services/system-development' },
    { name: 'Company Management', href: '/services/company-management' },
    { name: 'Custom Solutions', href: '/services/custom-solutions' },
    { name: 'Resources', href: '/resources' }
  ];

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'All Products', href: '/products/all' },
    { name: 'Resources', href: '/resources' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '#privacy' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '#help' },
    { name: 'Documentation', href: '/resources' },
    { name: 'API Reference', href: '#api' },
    { name: 'Training', href: '#training' },
    { name: 'Status', href: '#status' }
  ];

  return (
    <footer className="bg-gray-900 text-white">

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <img 
                  src={logo} 
                  alt="Cortex AI Technologies" 
                  className="h-20 w-auto"
                />
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Cortex AI Technologies is your trusted partner for AI-powered business solutions. We help organizations 
                transform their operations with cutting-edge technology and expert consultation.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-cyan-400 mr-3" />
                  <span className="text-gray-300">8329925318</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-cyan-400 mr-3" />
                  <span className="text-gray-300">cortexaitechnologies.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-cyan-400 mr-3" />
                  <span className="text-gray-300">Pune, Maharashtra</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Products</h4>
              <ul className="space-y-3">
                {productLinks.map((link, index) => (
                  <li key={index}>
                    {isInternalLink(link.href) ? (
                      <Link 
                        to={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Solutions</h4>
              <ul className="space-y-3">
                {solutionLinks.map((link, index) => (
                  <li key={index}>
                    {isInternalLink(link.href) ? (
                      <Link 
                        to={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-3">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    {isInternalLink(link.href) ? (
                      <Link 
                        to={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Support</h4>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    {isInternalLink(link.href) ? (
                      <Link 
                        to={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 lg:mb-0">
              © 2024 Cortex AI Technologies. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-cyan-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-cyan-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#cookies" className="hover:text-cyan-400 transition-colors duration-200">
                Cookie Policy
              </a>
              <a href="#security" className="hover:text-cyan-400 transition-colors duration-200">
                Security
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;