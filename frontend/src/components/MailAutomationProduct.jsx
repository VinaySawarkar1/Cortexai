import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Mail, Zap, BarChart3, Users, Clock, Target, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import NeuronStructure from './NeuronStructure';

const MailAutomationProduct = () => {
  const features = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Automated Email Campaigns",
      description: "Send personalized emails based on customer behavior and triggers using advanced AI algorithms that analyze customer interactions, purchase history, and engagement patterns to deliver highly targeted content."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Advanced Segmentation",
      description: "Target the right audience with precision using AI-powered segmentation that creates dynamic customer segments based on behavior, demographics, preferences, and lifecycle stage for maximum campaign effectiveness."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Performance Analytics",
      description: "Track open rates, clicks, and conversions with detailed reporting including A/B testing results, ROI analysis, customer journey mapping, and predictive analytics to optimize campaign performance."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Smart Automation",
      description: "Set up complex workflows that respond to customer actions with drag-and-drop automation builder, conditional logic, multi-channel campaigns, and intelligent timing optimization for maximum engagement."
    }
  ];

  const automationTypes = [
    {
      name: "Welcome Series",
      description: "Onboard new customers with personalized welcome sequences",
      icon: <Users className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Abandoned Cart Recovery", 
      description: "Re-engage customers who left items in their cart",
      icon: <Target className="w-8 h-8" />,
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Re-engagement Campaigns",
      description: "Win back inactive customers with targeted messaging",
      icon: <Zap className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Post-Purchase Follow-up",
      description: "Nurture customers after purchase with relevant content",
      icon: <Send className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const testimonials = [
    {
      name: "Jennifer Martinez",
      position: "Marketing Manager",
      company: "E-commerce Plus",
      rating: 5,
      text: "Our email open rates increased by 300% with Cortex Mail Automation. The AI recommendations are incredible!"
    },
    {
      name: "Robert Kim",
      position: "Growth Director",
      company: "StartupHub",
      rating: 5,
      text: "We automated our entire customer journey. Sales increased by 250% in just 3 months."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Mail Automation Platform
            </h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Automate your email marketing with AI-powered campaigns that convert prospects into loyal customers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                Start Free Trial
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                View Templates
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
              Powerful Email Automation Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create sophisticated email campaigns that engage customers at every stage of their journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automation Types Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Ready-to-Use Automation Templates
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Jumpstart your email marketing with proven automation workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {automationTypes.map((type, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-lg flex items-center justify-center text-white`}>
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.name}</h3>
                    <p className="text-gray-600 text-lg">{type.description}</p>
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
                Boost Your Email Marketing ROI
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">300% Higher Open Rates</h3>
                    <p className="text-gray-600">AI-optimized subject lines and send times</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Save 25 Hours Per Week</h3>
                    <p className="text-gray-600">Automated workflows eliminate manual tasks</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">250% Increase in Sales</h3>
                    <p className="text-gray-600">Targeted campaigns drive more conversions</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Campaign Analytics</h3>
                <p className="text-gray-600 mb-6">Track performance and optimize your campaigns with real-time insights</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600">300%</div>
                    <div className="text-sm text-gray-600">Open Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-emerald-600">250%</div>
                    <div className="text-sm text-gray-600">Sales Growth</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Automate Your Email Marketing?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Join thousands of businesses using our automation platform to boost engagement and drive sales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
              Start Free Trial
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MailAutomationProduct;
