import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  Brain, 
  Database, 
  Mail, 
  Users, 
  Settings, 
  Globe, 
  Code, 
  Building2,
  ArrowRight,
  Star
} from 'lucide-react';
import BuyNowButton from './BuyNowButton';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        // Fallback data if API fails
        setProducts([
          {
            id: 'crm',
            icon: Brain,
            title: 'AI-based CRM',
            description: 'Intelligent customer relationship management with AI-powered insights and automation.',
            features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows', 'Customer Insights'],
            color: 'from-cyan-500 to-blue-600',
            bgColor: 'bg-cyan-50',
            pricing: 'Starting at ₹2,999/month'
          },
          {
            id: 'erp',
            icon: Database,
            title: 'ERP Solutions',
            description: 'Comprehensive enterprise resource planning to streamline your business operations.',
            features: ['Inventory Management', 'Financial Planning', 'Supply Chain', 'Reporting'],
            color: 'from-blue-500 to-indigo-600',
            bgColor: 'bg-blue-50',
            pricing: 'Starting at ₹4,999/month'
          },
          {
            id: 'mail',
            icon: Mail,
            title: 'Mail Automation',
            description: 'Smart email marketing and automation platform with AI-driven personalization.',
            features: ['Email Campaigns', 'Automation Workflows', 'A/B Testing', 'Analytics'],
            color: 'from-green-500 to-emerald-600',
            bgColor: 'bg-green-50',
            pricing: 'Starting at ₹1,999/month'
          },
          {
            id: 'hr',
            icon: Users,
            title: 'HR Management',
            description: 'Complete human resource management system with payroll and performance tracking.',
            features: ['Employee Management', 'Payroll System', 'Performance Reviews', 'Attendance'],
            color: 'from-purple-500 to-violet-600',
            bgColor: 'bg-purple-50',
            pricing: 'Starting at ₹3,499/month'
          },
          {
            id: 'operations',
            icon: Settings,
            title: 'Operation Management',
            description: 'Optimize your business operations with intelligent process automation.',
            features: ['Process Automation', 'Resource Planning', 'Quality Control', 'Monitoring'],
            color: 'from-orange-500 to-red-600',
            bgColor: 'bg-orange-50',
            pricing: 'Starting at ₹3,999/month'
          },
          {
            id: 'web-dev',
            icon: Globe,
            title: 'Website Development',
            description: 'Professional website development services with modern technologies.',
            features: ['Responsive Design', 'SEO Optimization', 'E-commerce', 'Maintenance'],
            color: 'from-teal-500 to-cyan-600',
            bgColor: 'bg-teal-50',
            pricing: 'Starting at ₹49,999'
          },
          {
            id: 'system-dev',
            icon: Code,
            title: 'System Development',
            description: 'Custom software development tailored to your specific business needs.',
            features: ['Custom Software', 'API Integration', 'Database Design', 'Support'],
            color: 'from-gray-600 to-gray-800',
            bgColor: 'bg-gray-50',
            pricing: 'Custom Pricing'
          },
          {
            id: 'company-mgmt',
            icon: Building2,
            title: 'Company Management',
            description: 'All-in-one company management software for complete business oversight.',
            features: ['Document Management', 'Project Tracking', 'Communication', 'Analytics'],
            color: 'from-pink-500 to-rose-600',
            bgColor: 'bg-pink-50',
            pricing: 'Starting at ₹5,999/month'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Use fallback data
      setProducts([
        {
          id: 'crm',
          icon: Brain,
          title: 'AI-based CRM',
          description: 'Intelligent customer relationship management with AI-powered insights and automation.',
          features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows', 'Customer Insights'],
          color: 'from-cyan-500 to-blue-600',
          bgColor: 'bg-cyan-50',
          pricing: 'Starting at ₹2,999/month'
        },
        {
          id: 'erp',
          icon: Database,
          title: 'ERP Solutions',
          description: 'Comprehensive enterprise resource planning to streamline your business operations.',
          features: ['Inventory Management', 'Financial Planning', 'Supply Chain', 'Reporting'],
          color: 'from-blue-500 to-indigo-600',
          bgColor: 'bg-blue-50',
          pricing: 'Starting at ₹4,999/month'
        },
        {
          id: 'mail',
          icon: Mail,
          title: 'Mail Automation',
          description: 'Smart email marketing and automation platform with AI-driven personalization.',
          features: ['Email Campaigns', 'Automation Workflows', 'A/B Testing', 'Analytics'],
          color: 'from-green-500 to-emerald-600',
          bgColor: 'bg-green-50',
          pricing: 'Starting at ₹1,999/month'
        },
        {
          id: 'hr',
          icon: Users,
          title: 'HR Management',
          description: 'Complete human resource management system with payroll and performance tracking.',
          features: ['Employee Management', 'Payroll System', 'Performance Reviews', 'Attendance'],
          color: 'from-purple-500 to-violet-600',
          bgColor: 'bg-purple-50',
          pricing: 'Starting at ₹3,499/month'
        },
        {
          id: 'operations',
          icon: Settings,
          title: 'Operation Management',
          description: 'Optimize your business operations with intelligent process automation.',
          features: ['Process Automation', 'Resource Planning', 'Quality Control', 'Monitoring'],
          color: 'from-orange-500 to-red-600',
          bgColor: 'bg-orange-50',
          pricing: 'Starting at ₹3,999/month'
        },
        {
          id: 'web-dev',
          icon: Globe,
          title: 'Website Development',
          description: 'Professional website development services with modern technologies.',
          features: ['Responsive Design', 'SEO Optimization', 'E-commerce', 'Maintenance'],
          color: 'from-teal-500 to-cyan-600',
          bgColor: 'bg-teal-50',
          pricing: 'Starting at ₹49,999'
        },
        {
          id: 'system-dev',
          icon: Code,
          title: 'System Development',
          description: 'Custom software development tailored to your specific business needs.',
          features: ['Custom Software', 'API Integration', 'Database Design', 'Support'],
          color: 'from-gray-600 to-gray-800',
          bgColor: 'bg-gray-50',
          pricing: 'Custom Pricing'
        },
        {
          id: 'company-mgmt',
          icon: Building2,
          title: 'Company Management',
          description: 'All-in-one company management software for complete business oversight.',
          features: ['Document Management', 'Project Tracking', 'Communication', 'Analytics'],
          color: 'from-pink-500 to-rose-600',
          bgColor: 'bg-pink-50',
          pricing: 'Starting at ₹5,999/month'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getProductIcon = (productId) => {
    const iconMap = {
      'crm': Brain,
      'erp': Database,
      'mail': Mail,
      'hr': Users,
      'operations': Settings,
      'web-dev': Globe,
      'system-dev': Code,
      'company-mgmt': Building2
    };
    return iconMap[productId] || Brain;
  };

  const getProductColor = (productId) => {
    const colorMap = {
      'crm': { color: 'from-cyan-500 to-blue-600', bgColor: 'bg-cyan-50' },
      'erp': { color: 'from-blue-500 to-indigo-600', bgColor: 'bg-blue-50' },
      'mail': { color: 'from-green-500 to-emerald-600', bgColor: 'bg-green-50' },
      'hr': { color: 'from-purple-500 to-violet-600', bgColor: 'bg-purple-50' },
      'operations': { color: 'from-orange-500 to-red-600', bgColor: 'bg-orange-50' },
      'web-dev': { color: 'from-teal-500 to-cyan-600', bgColor: 'bg-teal-50' },
      'system-dev': { color: 'from-gray-600 to-gray-800', bgColor: 'bg-gray-50' },
      'company-mgmt': { color: 'from-pink-500 to-rose-600', bgColor: 'bg-pink-50' }
    };
    return colorMap[productId] || { color: 'from-cyan-500 to-blue-600', bgColor: 'bg-cyan-50' };
  };

  if (loading) {
    return (
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gray-900">Powerful Solutions for</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Every Business Need
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive suite of AI-powered business solutions designed to 
            transform your operations and accelerate growth.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const IconComponent = getProductIcon(product.id);
            const colors = getProductColor(product.id);
            return (
              <Card 
                key={product.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 shadow-sm hover:border-gray-300"
              >
                <CardHeader className={`${colors.bgColor} rounded-t-lg p-4`}>
                  <div className={`w-10 h-10 bg-gradient-to-r ${colors.color} rounded-lg flex items-center justify-center mb-3 group-hover:shadow-lg transition-all duration-300`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-cyan-600 transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 leading-relaxed">
                    {product.description}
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
                      {product.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center text-xs text-gray-600">
                          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 border-t border-gray-100">
                      <BuyNowButton 
                        product={product} 
                        size="sm"
                        showDiscount={false}
                        className="mb-2"
                      />
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full text-xs h-8"
                        onClick={() => window.location.href = `/products/${product.id}`}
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

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Need a custom solution?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Our expert team can build tailored solutions that perfectly match your unique business requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => window.location.href = '/contact'}
              >
                Consult Our Experts
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50 transition-all duration-200"
                onClick={() => window.location.href = '/products/all'}
              >
                View All Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;