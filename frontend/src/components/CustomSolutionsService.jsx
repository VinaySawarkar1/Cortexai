import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Settings, Code, Zap, Target, Brain, Database, Cloud, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const CustomSolutionsService = () => {
  const service = {
    id: 'custom-solutions',
    title: 'Custom AI Solutions',
    description: 'Tailored AI solutions designed specifically for your unique business needs',
    pricing: 'Starting at ₹75,000',
    features: ['Custom Development', 'AI Integration', 'Scalable Architecture', 'Dedicated Support']
  };

  const features = [
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Bespoke Solution Development",
      description: "Custom-built solutions designed specifically for your business requirements, industry challenges, and unique operational needs with complete flexibility and scalability."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Advanced AI Integration",
      description: "Integrate cutting-edge AI technologies including machine learning, natural language processing, computer vision, and predictive analytics tailored to your specific use cases."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Custom Software Development",
      description: "Full-stack development services using modern technologies and frameworks to create robust, scalable, and maintainable software solutions that grow with your business."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Architecture & Analytics",
      description: "Design and implement custom data architectures, ETL processes, and advanced analytics solutions to unlock insights from your data and drive informed decision-making."
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud-Native Solutions",
      description: "Build cloud-native applications with microservices architecture, containerization, and DevOps practices for maximum scalability, reliability, and performance."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Implement enterprise-grade security measures including authentication, authorization, encryption, and compliance with industry standards and regulations."
    }
  ];

  const aiCapabilities = [
    {
      title: "Machine Learning Models",
      description: "Custom ML models trained on your data for predictive analytics, pattern recognition, and intelligent automation specific to your business domain.",
      benefit: "Improve accuracy by 85%"
    },
    {
      title: "Natural Language Processing",
      description: "AI-powered text analysis, sentiment analysis, chatbots, and document processing solutions tailored to your industry and use cases.",
      benefit: "Reduce processing time by 70%"
    },
    {
      title: "Computer Vision Solutions",
      description: "Custom image and video analysis systems for quality control, object detection, facial recognition, and automated visual inspection.",
      benefit: "Increase automation by 90%"
    },
    {
      title: "Predictive Analytics",
      description: "Advanced forecasting models that predict trends, customer behavior, market changes, and business outcomes with high accuracy.",
      benefit: "Improve forecasting by 75%"
    }
  ];

  const industries = [
    {
      name: "Healthcare",
      solutions: ["Patient Management", "Medical Imaging AI", "Drug Discovery", "Telemedicine"],
      icon: "🏥"
    },
    {
      name: "Finance",
      solutions: ["Fraud Detection", "Risk Assessment", "Algorithmic Trading", "Credit Scoring"],
      icon: "💰"
    },
    {
      name: "Manufacturing",
      solutions: ["Quality Control", "Predictive Maintenance", "Supply Chain Optimization", "Process Automation"],
      icon: "🏭"
    },
    {
      name: "Retail",
      solutions: ["Demand Forecasting", "Personalization", "Inventory Optimization", "Customer Analytics"],
      icon: "🛍️"
    },
    {
      name: "Education",
      solutions: ["Learning Analytics", "Personalized Learning", "Assessment Automation", "Student Success Prediction"],
      icon: "🎓"
    },
    {
      name: "Agriculture",
      solutions: ["Crop Monitoring", "Yield Prediction", "Pest Detection", "Precision Farming"],
      icon: "🌾"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Analysis",
      description: "Deep dive into your business requirements, challenges, and objectives to understand the perfect solution approach."
    },
    {
      step: "02",
      title: "Solution Design",
      description: "Create detailed technical specifications, architecture design, and implementation roadmap tailored to your needs."
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Agile development process with continuous testing, feedback integration, and quality assurance."
    },
    {
      step: "04",
      title: "Deployment & Support",
      description: "Seamless deployment with comprehensive training, documentation, and ongoing support and maintenance."
    }
  ];

  const benefits = [
    {
      metric: "300%",
      description: "Average ROI improvement",
      icon: "📈"
    },
    {
      metric: "80%",
      description: "Reduction in manual processes",
      icon: "⚡"
    },
    {
      metric: "95%",
      description: "Solution accuracy rate",
      icon: "🎯"
    },
    {
      metric: "99%",
      description: "Client satisfaction score",
      icon: "⭐"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Rajesh Kumar",
      position: "CTO",
      company: "MedTech Innovations",
      text: "Their custom AI solution for medical imaging has revolutionized our diagnostic accuracy. The results exceeded our expectations.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      position: "VP Technology",
      company: "FinTech Solutions",
      text: "The custom fraud detection system they built has saved us millions. Incredible accuracy and real-time processing.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Custom AI Solutions</h1>
          <p className="text-xl lg:text-2xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Tailored AI solutions designed specifically for your unique business needs and industry challenges
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-indigo-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Custom Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to deployment, we build solutions that perfectly fit your business
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Advanced AI Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge AI technologies tailored to your specific requirements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiCapabilities.map((capability, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{capability.title}</h3>
                <p className="text-gray-600 mb-4">{capability.description}</p>
                <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                  {capability.benefit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom AI solutions across various industries with deep domain expertise
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{industry.name}</h3>
                <div className="space-y-2">
                  {industry.solutions.map((solution, idx) => (
                    <div key={idx} className="flex items-center text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {solution}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful delivery of your custom solution
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Custom Solutions?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven results and exceptional value for businesses across industries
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
      <section className="py-20 bg-gray-50">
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
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Build Your Custom Solution?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your requirements and create a solution that transforms your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-indigo-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600">
              Get Free Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CustomSolutionsService;