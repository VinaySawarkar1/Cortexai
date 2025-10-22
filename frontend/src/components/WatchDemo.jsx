import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  Play,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const WatchDemo = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isVideoPanelOpen, setIsVideoPanelOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  // Auto-select product from URL parameter
  useEffect(() => {
    const productId = searchParams.get('product');
    if (productId && products.length > 0) {
      const product = products.find(p => p.id === productId);
      if (product) {
        setSelectedProduct(product);
        setIsVideoPanelOpen(true);
      }
    }
  }, [searchParams, products]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/products?active_only=false');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        // Fallback data if API fails
        setProducts([
          { id: 'crm', title: 'AI-based CRM', description: 'Intelligent customer relationship management', features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows'] },
          { id: 'erp', title: 'ERP Solutions', description: 'Comprehensive enterprise resource planning', features: ['Inventory Management', 'Financial Planning', 'Supply Chain'] },
          { id: 'hr', title: 'HR Management', description: 'Complete human resource management system', features: ['Employee Management', 'Payroll System', 'Performance Reviews'] },
          { id: 'mail', title: 'Mail Automation', description: 'AI-powered email marketing automation', features: ['Campaign Automation', 'Personalization', 'A/B Testing'] },
          { id: 'operations', title: 'Operation Management', description: 'Optimize business operations', features: ['Process Automation', 'Resource Planning', 'Quality Control'] },
          { id: 'web-dev', title: 'Web Development', description: 'Custom web development solutions', features: ['Responsive Design', 'Performance Optimization', 'SEO Integration'] },
          { id: 'system-dev', title: 'System Development', description: 'Enterprise system development', features: ['Scalable Architecture', 'API Development', 'Database Design'] },
          { id: 'company-mgmt', title: 'Company Management', description: 'Comprehensive company management solutions', features: ['Organizational Structure', 'Team Collaboration', 'Performance Analytics'] }
        ]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback data if API fails
      setProducts([
        { id: 'crm', title: 'AI-based CRM', description: 'Intelligent customer relationship management', features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows'] },
        { id: 'erp', title: 'ERP Solutions', description: 'Comprehensive enterprise resource planning', features: ['Inventory Management', 'Financial Planning', 'Supply Chain'] },
        { id: 'hr', title: 'HR Management', description: 'Complete human resource management system', features: ['Employee Management', 'Payroll System', 'Performance Reviews'] },
        { id: 'mail', title: 'Mail Automation', description: 'AI-powered email marketing automation', features: ['Campaign Automation', 'Personalization', 'A/B Testing'] },
        { id: 'operations', title: 'Operation Management', description: 'Optimize business operations', features: ['Process Automation', 'Resource Planning', 'Quality Control'] },
        { id: 'web-dev', title: 'Web Development', description: 'Custom web development solutions', features: ['Responsive Design', 'Performance Optimization', 'SEO Integration'] },
        { id: 'system-dev', title: 'System Development', description: 'Enterprise system development', features: ['Scalable Architecture', 'API Development', 'Database Design'] },
        { id: 'company-mgmt', title: 'Company Management', description: 'Comprehensive company management solutions', features: ['Organizational Structure', 'Team Collaboration', 'Performance Analytics'] }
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
    return iconMap[productId] || Building2;
  };

  const getProductColor = (productId) => {
    const colorMap = {
      'crm': 'from-cyan-500 to-blue-600',
      'erp': 'from-blue-500 to-indigo-600',
      'mail': 'from-green-500 to-emerald-600',
      'hr': 'from-purple-500 to-pink-600',
      'operations': 'from-orange-500 to-red-600',
      'web-dev': 'from-teal-500 to-cyan-600',
      'system-dev': 'from-gray-500 to-slate-600',
      'company-mgmt': 'from-pink-500 to-rose-600'
    };
    return colorMap[productId] || 'from-blue-500 to-indigo-600';
  };

  const getProductBgColor = (productId) => {
    const bgColorMap = {
      'crm': 'bg-cyan-50',
      'erp': 'bg-blue-50',
      'mail': 'bg-green-50',
      'hr': 'bg-purple-50',
      'operations': 'bg-orange-50',
      'web-dev': 'bg-teal-50',
      'system-dev': 'bg-gray-50',
      'company-mgmt': 'bg-pink-50'
    };
    return bgColorMap[productId] || 'bg-blue-50';
  };

  const openVideoPanel = (product) => {
    setSelectedProduct(product);
    setIsVideoPanelOpen(true);
  };

  const closeVideoPanel = () => {
    setIsVideoPanelOpen(false);
    setSelectedProduct(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading demos...</p>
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
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Watch Demo</h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Explore our products and services through interactive demonstrations
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => {
            const IconComponent = getProductIcon(product.id);
            return (
              <Card 
                key={product.id} 
                className={`${getProductBgColor(product.id)} hover:shadow-xl transition-all duration-300 cursor-pointer group`}
                onClick={() => openVideoPanel(product)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${getProductColor(product.id)} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-sm">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-center">
                    <Button 
                      className={`bg-gradient-to-r ${getProductColor(product.id)} hover:opacity-90 text-white border-0`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openVideoPanel(product);
                      }}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Watch Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Video Panel Overlay */}
      {isVideoPanelOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            {/* Panel Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 bg-gradient-to-r ${getProductColor(selectedProduct?.id)} rounded-lg flex items-center justify-center`}>
                  {selectedProduct && React.createElement(getProductIcon(selectedProduct.id), { className: "w-5 h-5 text-white" })}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedProduct?.title}</h2>
                  <p className="text-sm text-gray-600">Product Demonstration</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={closeVideoPanel}
                className="text-gray-500 hover:text-gray-700"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Video Content */}
            <div className="p-6">
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-6">
                {selectedProduct?.video_url ? (
                  <video 
                    className="w-full h-full object-cover"
                    controls
                    poster={selectedProduct?.thumbnail_url}
                  >
                    <source src={selectedProduct.video_url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">No video available</p>
                      <p className="text-sm opacity-75">Video will be uploaded soon</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProduct?.description}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedProduct?.features?.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className={`w-2 h-2 bg-gradient-to-r ${getProductColor(selectedProduct?.id)} rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    )) || (
                      <li className="text-gray-500">Features coming soon</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default WatchDemo;