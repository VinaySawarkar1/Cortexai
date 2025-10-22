import React from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Settings, Database, Cloud, Shield, Zap, Code, Server, Cpu, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const SystemDevelopmentService = () => {
  const service = {
    id: 'system-dev',
    title: 'Custom System Development',
    description: 'Build robust, scalable systems tailored to your business needs',
    pricing: 'Starting at ₹50,000',
    features: ['Custom Architecture', 'Scalable Design', 'API Integration', 'Cloud Deployment']
  };

  const features = [
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Custom System Architecture",
      description: "Design and build custom systems from scratch using modern technologies like microservices, cloud-native architecture, and containerization for maximum scalability and performance."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Database Design & Optimization",
      description: "Expert database design with optimization for performance, security, and scalability. Support for SQL, NoSQL, and hybrid database solutions tailored to your data requirements."
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Infrastructure",
      description: "Deploy and manage systems on AWS, Azure, or Google Cloud with auto-scaling, load balancing, and disaster recovery solutions for enterprise-grade reliability."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Security Implementation",
      description: "Comprehensive security measures including authentication, authorization, data encryption, API security, and compliance with industry standards like GDPR, HIPAA, and SOC 2."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "API Development",
      description: "RESTful and GraphQL APIs with comprehensive documentation, versioning, rate limiting, and integration capabilities for seamless third-party connections."
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "DevOps & Automation",
      description: "Complete DevOps pipeline with CI/CD, automated testing, monitoring, logging, and deployment automation for faster development cycles and higher quality."
    }
  ];

  const aiAutomation = [
    {
      title: "Intelligent Code Generation",
      description: "AI-powered code generation and optimization that reduces development time while maintaining high code quality and following best practices.",
      benefit: "Reduce development time by 40%"
    },
    {
      title: "Automated Testing",
      description: "AI-driven testing frameworks that automatically generate test cases, perform regression testing, and identify potential bugs before deployment.",
      benefit: "Increase code quality by 85%"
    },
    {
      title: "Smart Performance Monitoring",
      description: "AI-powered monitoring systems that predict performance issues, optimize resource usage, and automatically scale infrastructure based on demand.",
      benefit: "Improve system performance by 60%"
    },
    {
      title: "Predictive Maintenance",
      description: "Machine learning algorithms that predict system failures, schedule maintenance, and optimize resource allocation for maximum uptime.",
      benefit: "Reduce downtime by 70%"
    }
  ];

  const technologies = [
    {
      category: "Backend",
      items: ["Node.js", "Python", "Java", "C#", "Go", "Rust"],
      icon: <Server className="w-8 h-8" />
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Elasticsearch"],
      icon: <Database className="w-8 h-8" />
    },
    {
      category: "Cloud Platforms",
      items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
      icon: <Cloud className="w-8 h-8" />
    },
    {
      category: "Security",
      items: ["OAuth 2.0", "JWT", "SSL/TLS", "Encryption", "Firewalls"],
      icon: <Shield className="w-8 h-8" />
    }
  ];

  const benefits = [
    {
      metric: "99.9%",
      description: "System uptime guarantee",
      icon: "🛡️"
    },
    {
      metric: "50%",
      description: "Faster time to market",
      icon: "⚡"
    },
    {
      metric: "300%",
      description: "Scalability improvement",
      icon: "📈"
    },
    {
      metric: "95%",
      description: "Bug reduction rate",
      icon: "🎯"
    }
  ];

  const testimonials = [
    {
      name: "Amit Patel",
      position: "CTO",
      company: "FinTech Solutions",
      text: "The custom system they built handles 10x more transactions than our previous solution. Incredible performance and reliability.",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      position: "Technical Director",
      company: "E-commerce Giant",
      text: "Their system architecture is rock-solid. We've scaled from 1K to 1M users without any performance issues.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Custom System Development</h1>
          <p className="text-xl lg:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
            Build robust, scalable systems that grow with your business and exceed performance expectations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              View Case Studies
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive System Development
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to deployment, we build systems that deliver exceptional performance and reliability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg flex items-center justify-center text-white mb-4">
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
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Enhanced Development
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leverage artificial intelligence to build smarter, more efficient systems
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

      {/* Technologies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge technologies and frameworks for building modern, scalable systems
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {tech.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{tech.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                      {item}
                    </span>
                  ))}
                </div>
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
              Why Choose Our System Development?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven track record of delivering high-performance, scalable systems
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Build Your Dream System?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your requirements and create a system that exceeds your expectations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={service} 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SystemDevelopmentService;