import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, Download, Play, BookOpen, FileText, Users, Building, Mail, Calendar, Settings, Globe, Code, BarChart3, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ImagePlaceholder from './ImagePlaceholder';

const ResourcesPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/products?active_only=false');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProductIcon = (productId) => {
    const iconMap = {
      'crm': Users,
      'erp': Building,
      'mail': Mail,
      'hr': Users,
      'operations': Settings,
      'web-dev': Globe,
      'system-dev': Code,
      'company-mgmt': Building
    };
    return iconMap[productId] || Building;
  };

  const getProductColor = (productId) => {
    const colorMap = {
      'crm': 'from-cyan-600 to-blue-600',
      'erp': 'from-blue-600 to-purple-600',
      'mail': 'from-green-600 to-emerald-600',
      'hr': 'from-purple-600 to-violet-600',
      'operations': 'from-orange-600 to-red-600',
      'web-dev': 'from-teal-600 to-cyan-600',
      'system-dev': 'from-gray-600 to-gray-800',
      'company-mgmt': 'from-pink-600 to-rose-600'
    };
    return colorMap[productId] || 'from-blue-600 to-purple-600';
  };

  const resources = [
    {
      category: "Products",
      items: products.map(product => {
        const IconComponent = getProductIcon(product.id);
        return {
          title: product.title,
          description: product.description,
          image: product.image_url || "/src/images/placeholder.jpg",
          icon: <IconComponent className="w-8 h-8" />,
          color: getProductColor(product.id),
          href: `/products/${product.id}`,
          resources: [
            { type: "PDF Guide", title: `${product.title} Implementation Guide`, icon: <FileText className="w-4 h-4" /> },
            { type: "Video", title: `${product.title} Demo Walkthrough`, icon: <Play className="w-4 h-4" /> },
            { type: "Case Study", title: `${product.title} Success Stories`, icon: <BookOpen className="w-4 h-4" /> }
          ]
        };
      })
    },
    {
      category: "Services",
      items: [
        {
          title: "Company Management Solutions",
          description: "Comprehensive company management services to streamline operations and drive growth.",
          image: "/src/images/company-management.jpg",
          icon: <BarChart3 className="w-8 h-8" />,
          color: "from-slate-600 to-gray-700",
          href: "/services/company-management",
          resources: [
            { type: "Framework", title: "Management Framework", icon: <FileText className="w-4 h-4" /> },
            { type: "Workshop", title: "Leadership Workshop", icon: <Play className="w-4 h-4" /> },
            { type: "Assessment", title: "Company Health Check", icon: <Download className="w-4 h-4" /> }
          ]
        },
        {
          title: "Custom Solutions Development",
          description: "Bespoke software solutions tailored to your specific business needs.",
          image: "/src/images/custom-solutions.jpg",
          icon: <Code className="w-8 h-8" />,
          color: "from-violet-600 to-purple-700",
          href: "/services/custom-solutions",
          resources: [
            { type: "Process", title: "Development Process Guide", icon: <BookOpen className="w-4 h-4" /> },
            { type: "Portfolio", title: "Project Portfolio", icon: <FileText className="w-4 h-4" /> },
            { type: "Template", title: "Requirements Template", icon: <Download className="w-4 h-4" /> }
          ]
        },
        {
          title: "System Development Services",
          description: "End-to-end system development services for enterprise applications.",
          image: "/src/images/system-development.jpg",
          icon: <Zap className="w-8 h-8" />,
          color: "from-indigo-600 to-blue-700",
          href: "/services/system-development",
          resources: [
            { type: "Architecture", title: "System Architecture Guide", icon: <FileText className="w-4 h-4" /> },
            { type: "Security", title: "Security Best Practices", icon: <Shield className="w-4 h-4" /> },
            { type: "Testing", title: "Testing Framework", icon: <Download className="w-4 h-4" /> }
          ]
        }
      ]
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading resources...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Resources</h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Access comprehensive guides, demos, and resources for all our products and services
          </p>
        </div>
      </div>

      {/* Resources Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {resources.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              {section.category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-r from-gray-100 to-gray-200">
                    {item.image && item.image !== "/src/images/placeholder.jpg" ? (
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} flex items-center justify-center ${item.image && item.image !== "/src/images/placeholder.jpg" ? 'hidden' : 'flex'}`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {item.description}
                    </p>

                    {/* Resources */}
                    <div className="space-y-2 mb-6">
                      {item.resources.map((resource, resourceIndex) => (
                        <div key={resourceIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                          {resource.icon}
                          <span>{resource.title}</span>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Link to={item.href} className="flex-1">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ResourcesPage;