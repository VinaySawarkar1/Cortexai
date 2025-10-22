import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Settings, BarChart3, Zap, Target, Clock, Users, Database, Shield, TrendingUp, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const OperationManagementProduct = () => {
  const product = {
    id: 'operations-mgmt',
    title: 'Operations Management System',
    description: 'Streamline and optimize your business operations with intelligent automation',
    pricing: 'Starting at ₹5,999/month',
    features: ['Process Automation', 'Resource Optimization', 'Performance Monitoring', 'Quality Control']
  };

  const features = [
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Intelligent Process Automation",
      description: "Automate complex business processes with AI-powered workflows that adapt to changing conditions, reduce manual errors, and increase operational efficiency across all departments."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-time Performance Monitoring",
      description: "Monitor key performance indicators, operational metrics, and business processes in real-time with comprehensive dashboards and automated alerts for proactive management."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Resource Optimization",
      description: "Optimize resource allocation, capacity planning, and utilization with AI-driven insights that maximize efficiency while minimizing costs and waste."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Quality Management",
      description: "Implement comprehensive quality control systems with automated inspections, compliance monitoring, and continuous improvement processes to ensure consistent quality standards."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Supply Chain Management",
      description: "Manage end-to-end supply chain operations with demand forecasting, inventory optimization, vendor management, and logistics coordination for seamless operations."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Workforce Management",
      description: "Optimize workforce planning, scheduling, and productivity with AI-powered insights that balance workload, skills, and availability for maximum operational efficiency."
    }
  ];

  const aiAutomation = [
    {
      title: "Predictive Maintenance",
      description: "AI predicts equipment failures and maintenance needs before they occur, reducing downtime and extending asset life through proactive maintenance scheduling.",
      benefit: "Reduce downtime by 60%"
    },
    {
      title: "Demand Forecasting",
      description: "Machine learning models analyze historical data, market trends, and external factors to accurately predict demand and optimize inventory levels.",
      benefit: "Improve forecast accuracy by 85%"
    },
    {
      title: "Process Optimization",
      description: "AI continuously analyzes operational processes to identify bottlenecks, inefficiencies, and optimization opportunities for improved performance.",
      benefit: "Increase efficiency by 45%"
    },
    {
      title: "Anomaly Detection",
      description: "Automated detection of unusual patterns, deviations, and potential issues in operations to enable quick response and prevent problems.",
      benefit: "Reduce operational risks by 70%"
    }
  ];

  const modules = [
    {
      name: "Production Management",
      description: "End-to-end production planning, scheduling, and monitoring",
      icon: <Settings className="w-8 h-8" />
    },
    {
      name: "Inventory Control",
      description: "Smart inventory management with automated reordering and optimization",
      icon: <Database className="w-8 h-8" />
    },
    {
      name: "Quality Assurance",
      description: "Comprehensive quality control and compliance management",
      icon: <Shield className="w-8 h-8" />
    },
    {
      name: "Supply Chain",
      description: "Complete supply chain visibility and optimization",
      icon: <Globe className="w-8 h-8" />
    },
    {
      name: "Performance Analytics",
      description: "Advanced analytics and reporting for operational insights",
      icon: <BarChart3 className="w-8 h-8" />
    },
    {
      name: "Resource Planning",
      description: "Intelligent resource allocation and capacity planning",
      icon: <Target className="w-8 h-8" />
    }
  ];

  const benefits = [
    {
      metric: "40%",
      description: "Reduction in operational costs",
      icon: "💰"
    },
    {
      metric: "65%",
      description: "Improvement in efficiency",
      icon: "⚡"
    },
    {
      metric: "90%",
      description: "Process automation rate",
      icon: "🤖"
    },
    {
      metric: "95%",
      description: "Quality compliance score",
      icon: "⭐"
    }
  ];

  const testimonials = [
    {
      name: "Ravi Kumar",
      position: "Operations Director",
      company: "Manufacturing Corp",
      text: "The operations management system has transformed our production efficiency. We've reduced costs by 40% while improving quality.",
      rating: 5
    },
    {
      name: "Sneha Patel",
      position: "COO",
      company: "Logistics Solutions",
      text: "The AI-powered forecasting has revolutionized our supply chain. We now have 95% accuracy in demand prediction.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Operations Management System</h1>
          <p className="text-xl lg:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Streamline and optimize your business operations with intelligent automation and real-time monitoring
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={product} 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
              View Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Operations Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to optimize and streamline your business operations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Automation */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Intelligent automation that transforms your operational efficiency
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiAutomation.map((automation, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{automation.title}</h3>
                <p className="text-gray-600 mb-4">{automation.description}</p>
                <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                  {automation.benefit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Integrated Operations Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive modules that work together to optimize your entire operation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {module.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{module.name}</h3>
                <p className="text-gray-600 text-sm">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Transform Your Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join hundreds of companies that have revolutionized their operations with our solution
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-4">{benefit.icon}</div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{benefit.metric}</div>
                <div className="text-gray-600">{benefit.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Client Success Stories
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
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Optimize Your Operations?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Transform your business operations with intelligent automation and real-time monitoring
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={product} 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OperationManagementProduct;