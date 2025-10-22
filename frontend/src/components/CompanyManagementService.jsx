import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Building, Users, BarChart3, Shield, Zap, Target, TrendingUp, Globe, Settings, Database, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const CompanyManagementService = () => {
  const service = {
    id: 'company-mgmt',
    title: 'Comprehensive Company Management',
    description: 'Streamline operations and drive growth with integrated management solutions',
    pricing: 'Starting at ₹8,999/month',
    features: ['Organizational Structure', 'Team Collaboration', 'Performance Analytics', 'Governance & Compliance']
  };

  const features = [
    {
      icon: <Building className="w-6 h-6" />,
      title: "Organizational Structure Management",
      description: "Design and manage your company's organizational structure with role-based access, hierarchy management, and department coordination for optimal workflow and accountability."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Advanced Team Collaboration",
      description: "Enhance team collaboration with integrated communication tools, project management capabilities, file sharing, and real-time collaboration features across all departments."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Comprehensive Performance Analytics",
      description: "Track company-wide performance metrics, KPIs, and generate comprehensive reports with AI-powered insights for strategic decision-making and business optimization."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Governance & Compliance Management",
      description: "Ensure regulatory compliance, maintain governance standards, and manage risk across all business operations with automated compliance monitoring and reporting."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Strategic Planning & Execution",
      description: "Align company goals with departmental objectives, track progress, and ensure successful execution of strategic initiatives with comprehensive planning tools."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi-location Management",
      description: "Manage multiple offices, branches, or locations with centralized control, local autonomy, and seamless coordination across geographical boundaries."
    }
  ];

  const aiAutomation = [
    {
      title: "Intelligent Resource Allocation",
      description: "AI analyzes workload, skills, and availability to automatically assign tasks and projects to the most suitable team members for optimal productivity.",
      benefit: "Increase productivity by 45%"
    },
    {
      title: "Predictive Performance Management",
      description: "Machine learning models predict team performance, identify bottlenecks, and suggest improvements to optimize organizational efficiency.",
      benefit: "Improve efficiency by 60%"
    },
    {
      title: "Automated Compliance Monitoring",
      description: "AI continuously monitors compliance requirements, generates reports, and alerts management to potential issues before they become problems.",
      benefit: "Reduce compliance risks by 80%"
    },
    {
      title: "Smart Decision Support",
      description: "AI-powered analytics provide insights and recommendations for strategic decisions based on historical data and market trends.",
      benefit: "Improve decision accuracy by 70%"
    }
  ];

  const modules = [
    {
      name: "Organizational Chart",
      description: "Visual org structure with role definitions and reporting relationships",
      icon: <Building className="w-8 h-8" />
    },
    {
      name: "Project Management",
      description: "End-to-end project tracking with resource allocation and timeline management",
      icon: <Target className="w-8 h-8" />
    },
    {
      name: "Performance Dashboard",
      description: "Real-time KPIs and performance metrics across all departments",
      icon: <BarChart3 className="w-8 h-8" />
    },
    {
      name: "Compliance Center",
      description: "Centralized compliance management with automated reporting and alerts",
      icon: <Shield className="w-8 h-8" />
    },
    {
      name: "Communication Hub",
      description: "Integrated messaging, video calls, and collaboration tools",
      icon: <Users className="w-8 h-8" />
    },
    {
      name: "Document Management",
      description: "Secure document storage, version control, and access management",
      icon: <Database className="w-8 h-8" />
    }
  ];

  const benefits = [
    {
      metric: "50%",
      description: "Reduction in administrative overhead",
      icon: "⚡"
    },
    {
      metric: "35%",
      description: "Improvement in team productivity",
      icon: "📈"
    },
    {
      metric: "90%",
      description: "Compliance automation rate",
      icon: "🛡️"
    },
    {
      metric: "95%",
      description: "Management satisfaction score",
      icon: "⭐"
    }
  ];

  const testimonials = [
    {
      name: "Vikram Singh",
      position: "CEO",
      company: "TechCorp Industries",
      text: "This system transformed how we manage our multi-location business. Everything is now centralized and automated.",
      rating: 5
    },
    {
      name: "Anita Desai",
      position: "Operations Director",
      company: "Global Solutions Ltd",
      text: "The AI-powered insights help us make better decisions faster. Our productivity has increased significantly.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-600 to-gray-700 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Company Management Solutions</h1>
          <p className="text-xl lg:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto">
            Comprehensive company management solutions to streamline operations, enhance collaboration, and drive sustainable growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-slate-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-600">
              Request Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Management Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage your company efficiently and effectively
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-gray-700 rounded-lg flex items-center justify-center text-white mb-4">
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
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Intelligent automation that transforms how you manage your company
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
              Integrated Management Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive modules that work together to provide complete company management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-gray-700 rounded-lg flex items-center justify-center text-white mb-4">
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
              Transform Your Company Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join hundreds of companies that have revolutionized their management with our solution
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
      <section className="py-20 bg-gradient-to-r from-slate-600 to-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Company Management?
          </h2>
          <p className="text-xl text-slate-200 mb-8 max-w-3xl mx-auto">
            Streamline operations, enhance collaboration, and drive growth with our comprehensive management solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-slate-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CompanyManagementService;