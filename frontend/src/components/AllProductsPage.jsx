import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Zap, BarChart3, Shield, Users, Building, Mail, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const AllProductsPage = () => {
  const products = [
    {
      name: "AI-based CRM",
      description: "Transform your sales process with intelligent customer relationship management",
      icon: <Users className="w-8 h-8" />,
      color: "from-cyan-600 to-blue-600",
      href: "/products/crm"
    },
    {
      name: "ERP Solutions",
      description: "Streamline your entire business with comprehensive enterprise resource planning",
      icon: <Building className="w-8 h-8" />,
      color: "from-blue-600 to-purple-600",
      href: "/products/erp"
    },
    {
      name: "Mail Automation",
      description: "Automate your email marketing with AI-powered campaigns that convert",
      icon: <Mail className="w-8 h-8" />,
      color: "from-green-600 to-emerald-600",
      href: "/products/mail-automation"
    },
    {
      name: "HR Management",
      description: "Streamline human resources with AI-powered employee management",
      icon: <Calendar className="w-8 h-8" />,
      color: "from-purple-600 to-pink-600",
      href: "/products/hr-management"
    },
    {
      name: "Operation Management",
      description: "Optimize business operations with intelligent process automation",
      icon: <Settings className="w-8 h-8" />,
      color: "from-teal-600 to-cyan-600",
      href: "/products/operation-management"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">All Products</h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Comprehensive suite of AI-powered business solutions designed to transform your operations
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-lg flex items-center justify-center text-white mb-6`}>
                  {product.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>
                <Link to={product.href}>
                  <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AllProductsPage;
