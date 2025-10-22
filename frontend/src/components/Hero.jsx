import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Play, Star, Users, Building, Zap } from 'lucide-react';
import heroBg from '../images/hero bg.png';

const Hero = () => {
  return (
    <section className="relative pt-20 pb-16 lg:pt-28 lg:pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-blue-400/20 to-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7">
            {/* Trust indicators */}
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600 ml-2">Rated 4.9/5</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>1,000+ businesses trust us</span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-gray-900">Grow your business with</span>{' '}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                AI-powered solutions
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform your operations with Cortex AI Technologies' comprehensive suite of AI-based business solutions. 
              From CRM and ERP to complete system development - we've got you covered.
            </p>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-cyan-600" />
                </div>
                <span className="text-gray-700">AI-Powered Automation</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-gray-700">Enterprise Ready</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                onClick={() => window.location.href = '/login'}
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-gray-300 hover:border-cyan-600 text-gray-700 hover:text-cyan-600 transition-all duration-200"
                onClick={() => window.location.href = '/watch-demo'}
              >
                <Play className="mr-2 w-4 h-4" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Hero Image/Visual */}
          <div className="lg:col-span-5 mt-12 lg:mt-0">
            <div className="relative">
              {/* Main hero image */}
              <div className="bg-white rounded-2xl shadow-2xl p-2 transform rotate-2 hover:rotate-0 transition-transform duration-500 max-w-md mx-auto">
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src={heroBg} 
                    alt="Cortex AI Technologies - AI Solutions Dashboard" 
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Floating tags */}
              <div className="absolute -top-2 -left-2 bg-white rounded-lg shadow-lg p-2 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">CRM Active</span>
                </div>
              </div>

              <div className="absolute -bottom-2 -right-2 bg-white rounded-lg shadow-lg p-2 transform rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">ERP Connected</span>
                </div>
              </div>

              <div className="absolute top-1/4 -right-3 bg-white rounded-lg shadow-lg p-2 transform rotate-12 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">Analytics</span>
                </div>
              </div>

              <div className="absolute bottom-1/4 -left-3 bg-white rounded-lg shadow-lg p-2 transform -rotate-12 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">Automation</span>
                </div>
              </div>

              <div className="absolute top-1/2 -left-4 bg-white rounded-lg shadow-lg p-2 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">AI Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;