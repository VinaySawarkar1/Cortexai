import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { ArrowRight, CheckCircle, Star, Users, Shield, Clock, BarChart3, UserCheck, Calendar, Brain, TrendingUp, FileText, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BuyNowButton from './BuyNowButton';
import NeuronStructure from './NeuronStructure';

const HRManagementProduct = () => {
  const [product, setProduct] = useState({
    id: 'hr',
    title: 'AI-Powered HR Management',
    description: 'Transform your human resources with intelligent automation and analytics',
    pricing: 'Starting at ₹3,499/month',
    features: ['Employee Management', 'Performance Analytics', 'Payroll Automation', 'Compliance Tracking']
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
        const hrProduct = products.find(p => p.id === 'hr');
        if (hrProduct) {
          setProduct(hrProduct);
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
      icon: <Users className="w-6 h-6" />,
      title: "AI-Powered Employee Management",
      description: "Complete employee lifecycle management with intelligent onboarding, performance tracking, and automated workflows that adapt to your organization's needs."
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Smart Attendance Tracking",
      description: "Advanced time tracking with facial recognition, geolocation verification, and automated scheduling that optimizes workforce allocation and reduces administrative overhead."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Predictive Performance Analytics",
      description: "Machine learning algorithms analyze employee performance patterns, predict potential issues, and recommend personalized development plans for optimal career growth."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Automated Compliance Management",
      description: "Stay compliant with labor laws, regulations, and industry standards through automated documentation, audit trails, and real-time compliance monitoring."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Intelligent Recruitment",
      description: "AI-powered candidate screening, skill matching, and interview scheduling that reduces hiring time by 60% while improving candidate quality."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Employee Engagement Analytics",
      description: "Monitor employee satisfaction, engagement levels, and retention risks with predictive analytics that help prevent turnover before it happens."
    }
  ];

  const aiAutomation = [
    {
      title: "Smart Resume Screening",
      description: "AI automatically screens resumes, matches candidates to job requirements, and ranks applicants based on skills, experience, and cultural fit.",
      benefit: "Reduce screening time by 80%"
    },
    {
      title: "Predictive Turnover Analysis",
      description: "Machine learning models identify employees at risk of leaving and suggest retention strategies based on historical data and engagement patterns.",
      benefit: "Decrease turnover by 35%"
    },
    {
      title: "Automated Payroll Processing",
      description: "Intelligent payroll automation that handles complex calculations, tax deductions, benefits, and generates reports with zero manual intervention.",
      benefit: "Save 25 hours per month"
    },
    {
      title: "Performance Prediction Models",
      description: "AI analyzes performance data to predict future success, identify training needs, and recommend career development paths for employees.",
      benefit: "Improve performance by 45%"
    }
  ];

  const applications = [
    {
      industry: "Technology",
      useCase: "Remote team management and performance tracking",
      result: "40% increase in productivity"
    },
    {
      industry: "Healthcare",
      useCase: "Staff scheduling and compliance management",
      result: "50% reduction in scheduling conflicts"
    },
    {
      industry: "Manufacturing",
      useCase: "Shift management and safety compliance",
      result: "30% improvement in safety scores"
    },
    {
      industry: "Retail",
      useCase: "Multi-location workforce management",
      result: "25% reduction in labor costs"
    }
  ];

  const benefits = [
    {
      metric: "60%",
      description: "Reduction in administrative time",
      icon: "⏰"
    },
    {
      metric: "35%",
      description: "Decrease in employee turnover",
      icon: "👥"
    },
    {
      metric: "45%",
      description: "Improvement in hiring efficiency",
      icon: "🎯"
    },
    {
      metric: "90%",
      description: "Employee satisfaction rating",
      icon: "⭐"
    }
  ];

  const testimonials = [
    {
      name: "Michael Chen",
      position: "HR Director",
      company: "TechCorp Solutions",
      text: "The AI-powered recruitment features have revolutionized our hiring process. We're finding better candidates faster than ever.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      position: "People Operations Manager",
      company: "HealthFirst Inc",
      text: "The predictive analytics helped us identify and retain our top performers. Employee satisfaction has never been higher.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20 relative overflow-hidden">
        <NeuronStructure />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">HR Management System</h1>
          <p className="text-xl lg:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Streamline your human resources with AI-powered HR management
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BuyNowButton 
              product={product} 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600"
            />
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              Watch Demo
            </Button>
          </div>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HRManagementProduct;
