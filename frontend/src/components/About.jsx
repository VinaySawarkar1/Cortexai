import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Target, 
  Users, 
  Award, 
  Globe, 
  TrendingUp, 
  Shield,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/team');
      if (response.ok) {
        const teamData = await response.json();
        setTeam(teamData);
      } else {
        // Fallback data if API fails
        setTeam([
          {
            id: "team-1",
            name: "Amit Sharma",
            role: "CEO & Founder",
            description: "Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.",
            image_url: "",
            linkedin_url: "",
            email: "amit@cortexaitechnologies.com"
          },
          {
            id: "team-2",
            name: "Priya Patel",
            role: "CTO",
            description: "AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.",
            image_url: "",
            linkedin_url: "",
            email: "priya@cortexaitechnologies.com"
          },
          {
            id: "team-3",
            name: "Rajesh Kumar",
            role: "VP of Sales",
            description: "Sales leader with 12+ years experience in B2B software and enterprise solutions.",
            image_url: "",
            linkedin_url: "",
            email: "rajesh@cortexaitechnologies.com"
          },
          {
            id: "team-4",
            name: "Sneha Gupta",
            role: "Head of Design",
            description: "UX design expert focused on creating intuitive and accessible business software interfaces.",
            image_url: "",
            linkedin_url: "",
            email: "sneha@cortexaitechnologies.com"
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching team members:', error);
      // Use fallback data
      setTeam([
        {
          id: "team-1",
          name: "Amit Sharma",
          role: "CEO & Founder",
          description: "Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.",
          image_url: "",
          linkedin_url: "",
          email: "amit@cortexaitechnologies.com"
        },
        {
          id: "team-2",
          name: "Priya Patel",
          role: "CTO",
          description: "AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.",
          image_url: "",
          linkedin_url: "",
          email: "priya@cortexaitechnologies.com"
        },
        {
          id: "team-3",
          name: "Rajesh Kumar",
          role: "VP of Sales",
          description: "Sales leader with 12+ years experience in B2B software and enterprise solutions.",
          image_url: "",
          linkedin_url: "",
          email: "rajesh@cortexaitechnologies.com"
        },
        {
          id: "team-4",
          name: "Sneha Gupta",
          role: "Head of Design",
          description: "UX design expert focused on creating intuitive and accessible business software interfaces.",
          image_url: "",
          linkedin_url: "",
          email: "sneha@cortexaitechnologies.com"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We constantly push the boundaries of AI and technology to deliver cutting-edge solutions.'
    },
    {
      icon: Users,
      title: 'Customer Success',
      description: 'Your success is our priority. We build lasting partnerships, not just products.'
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'Enterprise-grade security and reliability you can count on for your business.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Empowering businesses worldwide to transform and scale with AI-powered solutions.'
    }
  ];

  const milestones = [
    { year: '2020', title: 'Company Founded', description: 'Started with a vision to democratize AI for businesses' },
    { year: '2021', title: '1,000+ Customers', description: 'Reached our first major milestone in customer base' },
    { year: '2022', title: 'Series A Funding', description: 'Secured funding to accelerate product development' },
    { year: '2023', title: 'Global Expansion', description: 'Expanded operations to serve international markets' },
    { year: '2024', title: '1,000+ Businesses', description: 'Serving over 1,000 businesses worldwide' }
  ];


  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-gray-900">Transforming Business with</span>{' '}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                AI Innovation
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Cortex AI Technologies, we believe every business deserves access to powerful AI-driven solutions. 
              We're on a mission to democratize artificial intelligence and make it accessible for organizations of all sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To empower businesses worldwide with intelligent, AI-powered solutions that drive growth, 
                efficiency, and innovation. We're committed to making advanced technology accessible and 
                practical for organizations of every size and industry.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Democratize AI Technology</h4>
                    <p className="text-gray-600">Making advanced AI accessible to businesses of all sizes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Drive Business Growth</h4>
                    <p className="text-gray-600">Helping companies achieve measurable results and ROI</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Foster Innovation</h4>
                    <p className="text-gray-600">Enabling businesses to stay ahead in the digital age</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To be the world's leading provider of AI-powered business solutions, recognized for our 
                innovation, reliability, and customer success. We envision a future where every business 
                can harness the power of artificial intelligence to achieve extraordinary results.
              </p>
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">By 2025, we aim to:</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span>Serve 50,000+ businesses globally</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span>Generate ₹1B+ in customer value</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span>Launch in 20+ countries</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span>Lead the AI-business solutions market</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape our commitment to our customers and team.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>


      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced team combines deep technical expertise with business acumen to drive innovation.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
            {loading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mx-auto"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              team.map((member, index) => (
                <Card key={member.id || index} className="text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 max-w-md mx-auto">
                  <CardHeader>
                    {member.image_url ? (
                      <img 
                        src={member.image_url} 
                        alt={member.name}
                        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                      />
                    ) : (
                      <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <CardTitle className="text-xl font-bold text-gray-900">{member.name}</CardTitle>
                    <p className="text-cyan-600 font-semibold">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{member.description}</p>
                    {member.linkedin_url && (
                      <a 
                        href={member.linkedin_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block mt-3 text-cyan-600 hover:text-cyan-700 transition-colors"
                      >
                        LinkedIn Profile
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-3xl mx-auto">
            Join thousands of businesses that trust Cortex AI Technologies to drive their growth and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-cyan-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300"
              onClick={() => window.location.href = '/contact'}
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-cyan-600 transition-all duration-300"
              onClick={() => window.location.href = '/contact'}
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;