import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote, ArrowRight, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Button } from './ui/button';

const CustomerSuccess = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      position: 'CEO',
      company: 'TechFlow Solutions',
      image: '/api/placeholder/64/64',
      rating: 5,
      testimonial: 'Cortex AI Technologies transformed our business operations completely. The CRM system increased our sales by 150% within 6 months.',
      results: {
        metric: '150%',
        description: 'Increase in Sales'
      }
    },
    {
      id: 2,
      name: 'Priya Sharma',
      position: 'Operations Director',
      company: 'Global Enterprises',
      image: '/api/placeholder/64/64',
      rating: 5,
      testimonial: 'The ERP solution streamlined our entire workflow. We reduced operational costs by 40% while improving efficiency.',
      results: {
        metric: '40%',
        description: 'Cost Reduction'
      }
    },
    {
      id: 3,
      name: 'Michael Chen',
      position: 'CTO',
      company: 'Innovation Labs',
      image: '/api/placeholder/64/64',
      rating: 5,
      testimonial: 'Outstanding custom development work. The team delivered exactly what we needed, on time and within budget.',
      results: {
        metric: '99.9%',
        description: 'System Uptime'
      }
    }
  ];

  const stats = [
    {
      icon: Users,
      metric: '1,000+',
      label: 'Happy Customers',
      color: 'text-cyan-600'
    },
    {
      icon: TrendingUp,
      metric: '300%',
      label: 'Average ROI',
      color: 'text-green-600'
    },
    {
      icon: DollarSign,
      metric: '₹500M+',
      label: 'Revenue Generated',
      color: 'text-blue-600'
    },
    {
      icon: Star,
      metric: '4.9/5',
      label: 'Customer Rating',
      color: 'text-yellow-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gray-900">Trusted by</span>{' '}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how businesses like yours are achieving remarkable results with Cortex AI Technologies solutions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <IconComponent className={`w-8 h-8 mx-auto mb-4 ${stat.color}`} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.metric}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Quote className="w-8 h-8 text-cyan-600 mr-3" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.testimonial}"
                </p>

                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 mb-6">
                  <div className="text-2xl font-bold text-cyan-600 mb-1">
                    {testimonial.results.metric}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.results.description}
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">
                      {testimonial.position}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Studies Section */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Success Stories
            </h3>
            <p className="text-lg text-gray-600">
              Discover how our solutions have transformed businesses across industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-cyan-600 mb-2">Manufacturing</div>
              <div className="text-gray-700 mb-4">Reduced production costs by 35% with ERP integration</div>
              <Button variant="ghost" className="text-cyan-600 hover:text-cyan-700">
                Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="text-3xl font-bold text-green-600 mb-2">E-commerce</div>
              <div className="text-gray-700 mb-4">Increased conversion rates by 250% with CRM optimization</div>
              <Button variant="ghost" className="text-green-600 hover:text-green-700">
                Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">Healthcare</div>
              <div className="text-gray-700 mb-4">Improved patient satisfaction by 90% with custom solutions</div>
              <Button variant="ghost" className="text-purple-600 hover:text-purple-700">
                Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to join our success stories?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Start your transformation journey today with a free consultation.
          </p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Get Started Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CustomerSuccess;