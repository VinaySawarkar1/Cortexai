import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowRight, CheckCircle, Star, Globe, Code, Layout, Search, ShoppingCart, Shield, Zap, Clock, Users, BarChart3, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const WebDevelopmentProduct = () => {
  const product = {
    id: 'web-dev',
    title: 'Professional Website Development',
    description: 'Crafting stunning, high-performance websites tailored to your business needs.',
    pricing: 'Starting at ₹49,999',
    features: ['Responsive Design', 'SEO Optimization', 'E-commerce Integration', 'Ongoing Maintenance']
  };

  const webPackages = [
    {
      id: '1-month-support',
      icon: Clock,
      title: '1 Month Support',
      description: 'Perfect for small projects and quick website launches.',
      features: ['Basic Website Setup', 'Responsive Design', 'Contact Form', '1 Month Support'],
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      pricing: '₹10,500',
      originalPrice: '₹15,000'
    },
    {
      id: '3-months-support',
      icon: Globe,
      title: '3 Months Support',
      description: 'Comprehensive solution with advanced features and extended support.',
      features: ['Advanced SEO', 'Analytics Setup', 'CMS Integration', '3 Months Support'],
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      pricing: '₹17,500',
      originalPrice: '₹25,000',
      featured: true
    },
    {
      id: '6-months-support',
      icon: ShoppingCart,
      title: '6 Months Support',
      description: 'Full-featured solution with e-commerce capabilities and extended maintenance.',
      features: ['E-commerce Integration', 'Payment Gateway', 'Inventory Management', '6 Months Support'],
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50',
      pricing: '₹31,500',
      originalPrice: '₹45,000'
    },
    {
      id: '12-months-support',
      icon: Code,
      title: '12 Months Support',
      description: 'Premium solution with custom features and comprehensive long-term support.',
      features: ['Custom Development', 'API Integration', 'Advanced Analytics', '12 Months Support'],
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50',
      pricing: '₹52,500',
      originalPrice: '₹75,000'
    }
  ];

  const features = [
    {
      icon: <Layout className="w-6 h-6" />,
      title: "Responsive & Modern Design",
      description: "Beautiful, user-friendly designs that adapt seamlessly to any device, ensuring an optimal viewing experience for all your visitors."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "SEO Optimized Structure",
      description: "Built with search engine best practices in mind, ensuring your website ranks higher and attracts more organic traffic from day one."
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: "E-commerce Integration",
      description: "Robust e-commerce solutions with secure payment gateways, product catalogs, and inventory management to power your online store."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Scalable",
      description: "Enterprise-grade security measures and scalable architecture ensure your website is protected and can grow with your business."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Custom Functionality",
      description: "Tailored features and integrations to meet your unique business requirements, from custom forms to complex API integrations."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Ongoing Support & Maintenance",
      description: "Comprehensive post-launch support, regular updates, and performance monitoring to keep your website running smoothly."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      position: "Marketing Manager",
      company: "Innovate Digital",
      rating: 5,
      text: "Cortex AI delivered an outstanding website that perfectly captures our brand. Their attention to detail and technical expertise are unmatched!"
    },
    {
      name: "Rajesh Kumar",
      position: "CEO",
      company: "E-commerce Hub",
      rating: 5,
      text: "Our new e-commerce site is not only beautiful but also incredibly fast and secure. We've seen a significant increase in conversions since the launch."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">{product.title}</h1>
          <p className="text-xl lg:text-2xl text-teal-100 mb-8 max-w-3xl mx-auto">
            {product.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600">
              Get a Free Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-teal-600"
              onClick={() => window.location.href = '/watch-demo?product=web-dev'}
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Web Development Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-gray-900">Web Development</span>
              <br />
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Support Packages
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect support package for your web development needs with our special 30% discount offer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {webPackages.map((pkg) => {
              const IconComponent = pkg.icon;
              return (
                <Card 
                  key={pkg.id} 
                  className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 shadow-sm hover:border-gray-300"
                >
                  <CardHeader className={`${pkg.bgColor} rounded-t-lg p-4`}>
                    <div className={`w-10 h-10 bg-gradient-to-r ${pkg.color} rounded-lg flex items-center justify-center mb-3 group-hover:shadow-lg transition-all duration-300`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-cyan-600 transition-colors">
                      {pkg.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 leading-relaxed">
                      {pkg.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Features</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {pkg.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center text-xs text-gray-600">
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="pt-3 border-t border-gray-100">
                        <BuyNowButton 
                          product={pkg} 
                          size="sm"
                          showDiscount={false}
                          className="mb-2"
                        />
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full text-xs h-8"
                        >
                          Learn More
                          <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Web Development Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine technical expertise with creative design to deliver exceptional results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.position}, {testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Build Your Dream Website?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
            Let's create a powerful online presence that drives your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600">
              Contact Our Experts
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WebDevelopmentProduct;
