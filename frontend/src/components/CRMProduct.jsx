import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Users, Zap, BarChart3, Shield, Clock, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const CRMProduct = () => {
  const [product, setProduct] = useState({
    id: 'crm',
    title: 'AI-Based CRM System',
    description: 'Transform your sales process with intelligent customer relationship management powered by artificial intelligence',
    pricing: 'Starting at ₹2,999/month',
    features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows', 'Customer Insights']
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
        const crmProduct = products.find(p => p.id === 'crm');
        if (crmProduct) {
          setProduct(crmProduct);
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
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Powered Lead Scoring",
      description: "Automatically prioritize leads using machine learning algorithms that analyze customer behavior, engagement patterns, and conversion probability to maximize sales efficiency."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-time Analytics",
      description: "Track sales performance with comprehensive dashboards featuring predictive analytics, revenue forecasting, and performance metrics across all sales channels."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Customer Segmentation",
      description: "Group customers for targeted marketing campaigns using advanced demographic, behavioral, and psychographic analysis for personalized experiences."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Data Security",
      description: "Enterprise-grade security for all customer data with SOC 2 compliance, end-to-end encryption, and advanced access controls."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Automated Follow-ups",
      description: "Set up intelligent follow-up sequences that adapt based on customer interactions, ensuring no opportunity is missed."
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support with dedicated account managers and comprehensive training resources."
    }
  ];

  const aiAutomation = [
    {
      title: "Smart Lead Qualification",
      description: "AI automatically scores and qualifies leads based on 50+ data points including company size, industry, engagement history, and buying signals.",
      benefit: "Increase conversion rates by 40%"
    },
    {
      title: "Predictive Sales Forecasting",
      description: "Machine learning models predict deal closure probability, optimal pricing, and sales cycle duration with 85% accuracy.",
      benefit: "Improve forecast accuracy by 60%"
    },
    {
      title: "Automated Email Sequences",
      description: "AI-powered email campaigns that adapt content, timing, and frequency based on recipient behavior and engagement patterns.",
      benefit: "Boost email open rates by 35%"
    },
    {
      title: "Intelligent Task Automation",
      description: "Automatically create tasks, schedule follow-ups, and assign activities based on deal stage, customer behavior, and sales rep workload.",
      benefit: "Save 15 hours per week"
    }
  ];

  const applications = [
    {
      industry: "E-commerce",
      useCase: "Customer journey tracking and personalized product recommendations",
      result: "25% increase in average order value"
    },
    {
      industry: "SaaS",
      useCase: "Subscription management and churn prediction",
      result: "30% reduction in customer churn"
    },
    {
      industry: "Real Estate",
      useCase: "Lead nurturing and property matching",
      result: "40% faster deal closure"
    },
    {
      industry: "Healthcare",
      useCase: "Patient relationship management and appointment scheduling",
      result: "50% improvement in patient satisfaction"
    }
  ];

  const benefits = [
    {
      metric: "150%",
      description: "Average increase in sales revenue",
      icon: "📈"
    },
    {
      metric: "20hrs",
      description: "Time saved per week through automation",
      icon: "⏰"
    },
    {
      metric: "99.9%",
      description: "Uptime guarantee with enterprise SLA",
      icon: "🛡️"
    },
    {
      metric: "85%",
      description: "Customer satisfaction rating",
      icon: "⭐"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "Sales Director",
      company: "TechCorp Solutions",
      rating: 5,
      text: "Our sales increased by 180% after implementing Cortex CRM. The AI insights are game-changing!"
    },
    {
      name: "Mike Chen",
      position: "Marketing Manager", 
      company: "GrowthTech Inc",
      rating: 5,
      text: "The automation features saved us 15 hours per week. Highly recommended!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              AI-Based CRM System
            </h1>
            <p className="text-xl lg:text-2xl text-cyan-100 mb-8 max-w-3xl mx-auto">
              Transform your sales process with intelligent customer relationship management powered by artificial intelligence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BuyNowButton 
                product={product} 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-cyan-600"
              />
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-cyan-600"
                onClick={() => window.location.href = '/watch-demo?product=crm'}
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
              Powerful Features for Modern Sales Teams
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered CRM system provides everything you need to manage customer relationships and boost sales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our AI CRM?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Increase Sales by 150%</h3>
                    <p className="text-gray-600">AI-powered insights help identify the best opportunities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Save 20 Hours Per Week</h3>
                    <p className="text-gray-600">Automated workflows reduce manual tasks</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">99.9% Uptime Guarantee</h3>
                    <p className="text-gray-600">Reliable cloud infrastructure ensures continuous access</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-time Dashboard</h3>
                <p className="text-gray-600 mb-6">Monitor your sales pipeline, track performance metrics, and get AI-powered recommendations</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-cyan-600">150%</div>
                    <div className="text-sm text-gray-600">Sales Increase</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">20hrs</div>
                    <div className="text-sm text-gray-600">Time Saved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Automation Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Automation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our advanced AI algorithms automate complex sales processes, saving time and increasing efficiency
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

      {/* Industry Applications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industry Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how different industries leverage our CRM to achieve remarkable results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{app.industry}</h3>
                <p className="text-gray-600 mb-4 text-sm">{app.useCase}</p>
                <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm font-semibold">
                  {app.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of businesses that have transformed their sales with our AI-powered CRM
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
              What Our Customers Say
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
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Sales Process?
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-3xl mx-auto">
            Join thousands of businesses using our AI-powered CRM to increase sales and improve customer relationships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={product} 
              size="lg" 
              className="bg-white text-cyan-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-cyan-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CRMProduct;
