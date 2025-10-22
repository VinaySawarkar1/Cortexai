# ARISK AI Website - Technical Contracts & Integration Plan

## Project Overview
A professional Salesforce-like website for ARISK AI company featuring AI-powered business solutions including CRM, ERP, Mail Automation, HR, Operations Management, Website Development, System Development, and Company Management Software.

## Current Implementation Status
✅ **COMPLETED - Frontend with Mock Data**
- Professional homepage with hero section, products showcase, customer testimonials
- About page with company mission, values, timeline, team
- Contact page with contact form and information
- Responsive design with Salesforce-inspired aesthetics
- Navigation with dropdowns and proper routing
- All data currently mocked in `/frontend/src/mock.js`

## API Contracts

### 1. Products API
```
GET /api/products
Response: Array of product objects
{
  "id": "string",
  "title": "string",
  "description": "string",
  "features": ["string"],
  "pricing": "string",
  "icon": "string",
  "color": "string",
  "bgColor": "string",
  "category": "software|development",
  "isActive": "boolean"
}

POST /api/products (Admin only)
PUT /api/products/:id (Admin only)
DELETE /api/products/:id (Admin only)
```

### 2. Testimonials API
```
GET /api/testimonials
Response: Array of testimonial objects
{
  "id": "number",
  "name": "string",
  "position": "string",
  "company": "string",
  "rating": "number",
  "testimonial": "string",
  "results": {
    "metric": "string",
    "description": "string"
  },
  "isVisible": "boolean"
}

POST /api/testimonials (Admin only)
PUT /api/testimonials/:id (Admin only)
DELETE /api/testimonials/:id (Admin only)
```

### 3. Contact Form API
```
POST /api/contact
Request Body:
{
  "firstName": "string",
  "lastName": "string", 
  "email": "string",
  "company": "string",
  "phone": "string",
  "service": "string",
  "message": "string"
}

Response: { "success": true, "message": "Message sent successfully" }
```

### 4. Company Information API
```
GET /api/company
Response: Company details object
{
  "name": "string",
  "tagline": "string", 
  "description": "string",
  "contact": {
    "phone": "string",
    "email": "string",
    "address": "string"
  },
  "social": {
    "facebook": "string",
    "twitter": "string",
    "linkedin": "string",
    "instagram": "string"
  }
}

PUT /api/company (Admin only)
```

### 5. Statistics API
```
GET /api/stats
Response: Array of statistics
{
  "metric": "string",
  "label": "string", 
  "icon": "string",
  "color": "string"
}
```

### 6. Admin Authentication API
```
POST /api/admin/login
Request: { "username": "string", "password": "string" }
Response: { "token": "string", "user": { "id": "string", "username": "string" } }

POST /api/admin/logout
GET /api/admin/verify
```

## Mocked Data in Frontend

### Current Mock Data Location: `/frontend/src/mock.js`

**Data to be replaced with backend APIs:**
1. **companyInfo** - Company details, contact info, social links
2. **products** - All 8 product offerings with features and pricing
3. **testimonials** - Customer testimonials with results metrics
4. **stats** - Company statistics (customers, ROI, revenue, rating)
5. **navigationItems** - Navigation structure 
6. **footerLinks** - Footer navigation links
7. **caseStudies** - Industry case studies

## Backend Implementation Plan

### Phase 1: Core APIs & Database
1. **MongoDB Models:**
   - Product model with schema validation
   - Testimonial model with approval workflow
   - Contact form submission model
   - Company settings model
   - Admin user model

2. **Essential Endpoints:**
   - Products CRUD (public read, admin write)
   - Testimonials CRUD (public read, admin write) 
   - Contact form submission with email notifications
   - Company information management

### Phase 2: Admin Panel
1. **Admin Authentication:**
   - JWT-based authentication
   - Role-based access control
   - Session management

2. **Admin Dashboard:**
   - Product management interface
   - Testimonial approval system
   - Contact form submissions view
   - Company information editor
   - Analytics dashboard

3. **Content Management:**
   - Rich text editor for product descriptions
   - Image upload for testimonials/team
   - SEO metadata management
   - Multi-language support (future)

### Phase 3: Advanced Features
1. **Lead Management:**
   - Contact form to CRM integration
   - Lead scoring and tracking
   - Email automation workflows

2. **Analytics & Reporting:**
   - Website traffic analytics
   - Conversion tracking
   - Contact form analytics
   - A/B testing framework

## Frontend-Backend Integration

### Replace Mock Data:
1. **Remove mock imports** from components
2. **Add API service layer** with axios/fetch
3. **Implement loading states** and error handling
4. **Add React Query** for caching and optimization
5. **Update forms** to submit to real endpoints

### API Service Structure:
```javascript
// services/api.js
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const productsApi = {
  getAll: () => fetch(`${API_BASE}/products`),
  getById: (id) => fetch(`${API_BASE}/products/${id}`)
};

export const contactApi = {
  submit: (data) => fetch(`${API_BASE}/contact`, { 
    method: 'POST', 
    body: JSON.stringify(data) 
  })
};
```

### Environment Variables:
- `REACT_APP_BACKEND_URL` - Already configured
- `MONGO_URL` - Already configured in backend

## Database Schema

### Products Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  features: [String],
  pricing: String,
  icon: String,
  color: String,
  bgColor: String,
  category: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Testimonials Collection
```javascript
{
  _id: ObjectId,
  name: String,
  position: String,
  company: String,
  rating: Number,
  testimonial: String,
  results: {
    metric: String,
    description: String
  },
  isApproved: Boolean,
  isVisible: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Submissions Collection
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String,
  company: String,
  phone: String,
  service: String,
  message: String,
  status: String, // new, contacted, converted
  createdAt: Date,
  updatedAt: Date
}
```

## Testing Requirements
1. **API endpoint testing** with proper error handling
2. **Form validation** on both frontend and backend
3. **Authentication flow** testing
4. **Admin panel functionality** testing
5. **Responsive design** across devices
6. **Performance optimization** and loading states

## Security Considerations
1. **Input sanitization** for all user inputs
2. **Rate limiting** for contact form and APIs
3. **CORS configuration** for production
4. **Environment variable** security
5. **JWT token** expiration and refresh
6. **Admin panel** access control

## Future Enhancements
1. **Multi-language support**
2. **Blog/News section**
3. **Customer portal**
4. **Live chat integration**
5. **Email newsletter system**
6. **Advanced analytics dashboard**
7. **API documentation** (Swagger/OpenAPI)

---

**Next Steps:** 
1. Implement backend APIs following this contract
2. Replace frontend mock data with real API calls
3. Build admin panel for content management
4. Add comprehensive testing
5. Deploy to production environment