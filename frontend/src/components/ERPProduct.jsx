import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Building, BarChart3, Shield, Clock, Users, Zap, TrendingUp, Database, Globe, Settings, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const ERPProduct = () => {
  const [product, setProduct] = useState({
    id: 'erp',
    title: 'Enterprise Resource Planning',
    description: 'Comprehensive business management solution that integrates all your business processes',
    pricing: 'Starting at ₹4,999/month',
    features: ['Financial Management', 'Inventory Control', 'HR Management', 'Project Management']
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/products');
      if (response.ok) {
        const products = await response.json();
        const erpProduct = products.find(p => p.id === 'erp');
        if (erpProduct) {
          setProduct(erpProduct);
        }
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Building className="w-6 h-6" />,
      title: "Integrated Business Management",
      description: "Unify all business processes in one comprehensive platform with seamless data flow between departments, eliminating silos and improving collaboration across your entire organization."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-time Analytics",
      description: "Get instant insights into your business performance with advanced business intelligence, predictive analytics, and customizable dashboards that provide actionable insights for strategic decision-making."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Multi-user Access",
      description: "Collaborate across departments with role-based permissions, customizable workflows, and advanced user management features that ensure security while enabling seamless teamwork."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Bank-level security for all your business data with multi-factor authentication, data encryption, audit trails, and compliance with industry standards including GDPR, SOX, and HIPAA."
    }
  ];

  const modules = [
    {
      name: "Financial Management",
      description: "Complete accounting, budgeting, and financial reporting",
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      name: "Inventory Management", 
      description: "Track stock levels, orders, and supply chain operations",
      icon: <Building className="w-8 h-8" />
    },
    {
      name: "Human Resources",
      description: "Manage employees, payroll, and performance tracking",
      icon: <Users className="w-8 h-8" />
    },
    {
      name: "Project Management",
      description: "Plan, execute, and monitor projects with precision",
      icon: <BarChart3 className="w-8 h-8" />
    }
  ];

  const testimonials = [
    {
      name: "David Rodriguez",
      position: "Operations Director",
      company: "Manufacturing Plus",
      rating: 5,
      text: "Our operational efficiency improved by 200% with Cortex ERP. Everything is now streamlined!"
    },
    {
      name: "Lisa Wang",
      position: "CFO",
      company: "FinanceCorp",
      rating: 5,
      text: "The financial reporting capabilities are outstanding. We save 30 hours monthly on reporting."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Enterprise Resource Planning
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Streamline your entire business with our comprehensive ERP solution designed for modern enterprises
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Request Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Download Brochure
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-blue-600"
                onClick={() => window.location.href = '/watch-demo?product=erp'}
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Business Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our ERP system integrates all business functions into one powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Business Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every module you need to run your business efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white">
                    {module.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{module.name}</h3>
                    <p className="text-gray-600 text-lg">{module.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Transform Your Business Operations
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Reduce Costs by 35%</h3>
                    <p className="text-gray-600">Eliminate redundant processes and improve efficiency</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Improve Decision Making</h3>
                    <p className="text-gray-600">Real-time data and analytics for better business decisions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Scale Seamlessly</h3>
                    <p className="text-gray-600">Grow your business without system limitations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Intelligence</h3>
                <p className="text-gray-600 mb-6">Get comprehensive insights into every aspect of your business</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">35%</div>
                    <div className="text-sm text-gray-600">Cost Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600">200%</div>
                    <div className="text-sm text-gray-600">Efficiency Gain</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Automation Features */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Automation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Intelligent automation that streamlines operations and reduces manual work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Database className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Inventory Management</h3>
              <p className="text-gray-600 mb-4">AI predicts demand patterns and automatically reorders stock to prevent shortages and overstocking.</p>
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                Reduce inventory costs by 25%
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <TrendingUp className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automated Financial Reporting</h3>
              <p className="text-gray-600 mb-4">Generate comprehensive financial reports automatically with AI-powered insights and anomaly detection.</p>
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                Save 20 hours per month
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Settings className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Workflow Automation</h3>
              <p className="text-gray-600 mb-4">Automate approval processes, notifications, and task assignments based on predefined rules and AI learning.</p>
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                Increase productivity by 40%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored ERP solutions for different industries with specialized modules and workflows
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <Building className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Manufacturing</h3>
              <p className="text-gray-600 mb-4 text-sm">Production planning, quality control, and supply chain management</p>
              <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm font-semibold">
                30% faster production
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <Globe className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Retail</h3>
              <p className="text-gray-600 mb-4 text-sm">Multi-channel sales, inventory optimization, and customer analytics</p>
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                25% increase in sales
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <FileText className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Healthcare</h3>
              <p className="text-gray-600 mb-4 text-sm">Patient management, billing, and compliance tracking</p>
              <div className="bg-purple-100 text-purple-800 px-3 py-2 rounded-lg text-sm font-semibold">
                40% better efficiency
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <Users className="w-8 h-8 text-orange-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Professional Services</h3>
              <p className="text-gray-600 mb-4 text-sm">Project management, resource planning, and client billing</p>
              <div className="bg-orange-100 text-orange-800 px-3 py-2 rounded-lg text-sm font-semibold">
                35% higher profitability
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Transform Your Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of companies that have revolutionized their operations with our ERP solution
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">📊</div>
              <div className="text-4xl font-bold text-gray-900 mb-2">35%</div>
              <div className="text-gray-600">Reduction in operational costs</div>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">⚡</div>
              <div className="text-4xl font-bold text-gray-900 mb-2">200%</div>
              <div className="text-gray-600">Increase in efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🎯</div>
              <div className="text-4xl font-bold text-gray-900 mb-2">50%</div>
              <div className="text-gray-600">Faster decision making</div>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🛡️</div>
              <div className="text-4xl font-bold text-gray-900 mb-2">99.9%</div>
              <div className="text-gray-600">System uptime guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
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
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Streamline Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of enterprises using our ERP solution to optimize operations and drive growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={product} 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ERPProduct;
