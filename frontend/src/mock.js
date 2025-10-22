// Mock data for Cortex AI Technologies website
// This file contains all mock data that will later be replaced with real backend data

export const companyInfo = {
  name: 'Cortex AI Technologies',
  logo: '/src/images/logo.png',
  tagline: 'Grow your business with AI-powered solutions',
  description: 'Transform your operations with Cortex AI Technologies\' comprehensive suite of AI-based business solutions. From CRM and ERP to complete system development - we\'ve got you covered.',
  contact: {
    phone: '+91 12345 67890',
    email: 'hello@ariskai.com',
    address: 'Mumbai, India'
  },
  social: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    instagram: '#'
  }
};

export const products = [
  {
    id: 'crm',
    title: 'AI-based CRM',
    description: 'Intelligent customer relationship management with AI-powered insights and automation.',
    features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows', 'Customer Insights'],
    pricing: 'Starting at ₹2,999/month',
    icon: 'brain',
    color: 'from-cyan-500 to-blue-600',
    bgColor: 'bg-cyan-50'
  },
  {
    id: 'erp',
    title: 'ERP Solutions',
    description: 'Comprehensive enterprise resource planning to streamline your business operations.',
    features: ['Inventory Management', 'Financial Planning', 'Supply Chain', 'Reporting'],
    pricing: 'Starting at ₹4,999/month',
    icon: 'database',
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50'
  },
  {
    id: 'mail',
    title: 'Mail Automation',
    description: 'Smart email marketing and automation platform with AI-driven personalization.',
    features: ['Email Campaigns', 'Automation Workflows', 'A/B Testing', 'Analytics'],
    pricing: 'Starting at ₹1,999/month',
    icon: 'mail',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50'
  },
  {
    id: 'hr',
    title: 'HR Management',
    description: 'Complete human resource management system with payroll and performance tracking.',
    features: ['Employee Management', 'Payroll System', 'Performance Reviews', 'Attendance'],
    pricing: 'Starting at ₹3,499/month',
    icon: 'users',
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50'
  },
  {
    id: 'operations',
    title: 'Operation Management',
    description: 'Optimize your business operations with intelligent process automation.',
    features: ['Process Automation', 'Resource Planning', 'Quality Control', 'Monitoring'],
    pricing: 'Starting at ₹3,999/month',
    icon: 'settings',
    color: 'from-orange-500 to-red-600',
    bgColor: 'bg-orange-50'
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Professional website development services with modern technologies.',
    features: ['Responsive Design', 'SEO Optimization', 'E-commerce', 'Maintenance'],
    pricing: 'Starting at ₹49,999',
    icon: 'globe',
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-50'
  },
  {
    id: 'system-dev',
    title: 'System Development',
    description: 'Custom software development tailored to your specific business needs.',
    features: ['Custom Software', 'API Integration', 'Database Design', 'Support'],
    pricing: 'Custom Pricing',
    icon: 'code',
    color: 'from-gray-600 to-gray-800',
    bgColor: 'bg-gray-50'
  },
  {
    id: 'company-mgmt',
    title: 'Company Management',
    description: 'All-in-one company management software for complete business oversight.',
    features: ['Document Management', 'Project Tracking', 'Communication', 'Analytics'],
    pricing: 'Starting at ₹5,999/month',
    icon: 'building2',
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-50'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    position: 'CEO',
    company: 'TechFlow Solutions',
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
    rating: 5,
    testimonial: 'Outstanding custom development work. The team delivered exactly what we needed, on time and within budget.',
    results: {
      metric: '99.9%',
      description: 'System Uptime'
    }
  }
];

export const stats = [
  {
    metric: '1,000+',
    label: 'Happy Customers',
    icon: 'users',
    color: 'text-cyan-600'
  },
  {
    metric: '300%',
    label: 'Average ROI',
    icon: 'trending-up',
    color: 'text-green-600'
  },
  {
    metric: '₹500M+',
    label: 'Revenue Generated',
    icon: 'dollar-sign',
    color: 'text-blue-600'
  },
  {
    metric: '4.9/5',
    label: 'Customer Rating',
    icon: 'star',
    color: 'text-yellow-600'
  }
];

export const navigationItems = [
  {
    name: 'Products',
    hasDropdown: true,
    items: [
      { name: 'AI-based CRM', href: '#crm' },
      { name: 'ERP Solutions', href: '#erp' },
      { name: 'Mail Automation', href: '#mail' },
      { name: 'HR Management', href: '#hr' },
      { name: 'Operation Management', href: '#operations' },
      { name: 'All Products', href: '#products' }
    ]
  },
  {
    name: 'Solutions',
    hasDropdown: true,
    items: [
      { name: 'Website Development', href: '#web-dev' },
      { name: 'System Development', href: '#system-dev' },
      { name: 'Company Management', href: '#company-mgmt' },
      { name: 'Custom Solutions', href: '#custom' }
    ]
  },
  { name: 'Resources', href: '#resources' },
  { name: 'Company', href: '#company' },
  { name: 'Contact', href: '#contact' }
];

export const footerLinks = {
  products: [
    { name: 'AI-based CRM', href: '#crm' },
    { name: 'ERP Solutions', href: '#erp' },
    { name: 'Mail Automation', href: '#mail' },
    { name: 'HR Management', href: '#hr' },
    { name: 'Operation Management', href: '#operations' }
  ],
  solutions: [
    { name: 'Website Development', href: '#web-dev' },
    { name: 'System Development', href: '#system-dev' },
    { name: 'Company Management', href: '#company-mgmt' },
    { name: 'Custom Solutions', href: '#custom' },
    { name: 'Integration Services', href: '#integration' }
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Careers', href: '#careers' },
    { name: 'News & Events', href: '#news' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Partners', href: '#partners' }
  ],
  support: [
    { name: 'Help Center', href: '#help' },
    { name: 'Documentation', href: '#docs' },
    { name: 'API Reference', href: '#api' },
    { name: 'Training', href: '#training' },
    { name: 'Status', href: '#status' }
  ]
};

export const caseStudies = [
  {
    industry: 'Manufacturing',
    result: 'Reduced production costs by 35% with ERP integration',
    color: 'from-cyan-50 to-blue-50',
    textColor: 'text-cyan-600'
  },
  {
    industry: 'E-commerce',
    result: 'Increased conversion rates by 250% with CRM optimization',
    color: 'from-green-50 to-emerald-50',
    textColor: 'text-green-600'
  },
  {
    industry: 'Healthcare',
    result: 'Improved patient satisfaction by 90% with custom solutions',
    color: 'from-purple-50 to-violet-50',
    textColor: 'text-purple-600'
  }
];