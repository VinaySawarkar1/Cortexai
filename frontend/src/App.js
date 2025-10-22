import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import CustomerSuccess from "./components/CustomerSuccess";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import CRMProduct from "./components/CRMProduct";
import ERPProduct from "./components/ERPProduct";
import MailAutomationProduct from "./components/MailAutomationProduct";
import HRManagementProduct from "./components/HRManagementProduct";
import WebDevelopmentProduct from "./components/WebDevelopmentProduct";
import SystemDevelopmentService from "./components/SystemDevelopmentService";
import OperationManagementProduct from "./components/OperationManagementProduct";
import AllProductsPage from "./components/AllProductsPage";
import CompanyManagementService from "./components/CompanyManagementService";
import CustomSolutionsService from "./components/CustomSolutionsService";
import ResourcesPage from "./components/ResourcesPage";
import Dashboard from "./components/Dashboard";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import VerifyOTP from "./components/auth/VerifyOTP";
import ForgotPassword from "./components/auth/ForgotPassword";
import ResetPassword from "./components/auth/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminPanel from "./components/AdminPanel";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentFailure from "./components/PaymentFailure";
import WatchDemo from "./components/WatchDemo";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Products />
        <CustomerSuccess />
      </main>
      <Footer />
    </div>
  );
};

const AboutPage = () => {
  return (
    <div>
      <Header />
      <About />
      <Footer />
    </div>
  );
};

const ContactPage = () => {
  return (
    <div>
      <Header />
      <Contact />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products/crm" element={<CRMProduct />} />
            <Route path="/products/erp" element={<ERPProduct />} />
            <Route path="/products/mail-automation" element={<MailAutomationProduct />} />
            <Route path="/products/hr-management" element={<HRManagementProduct />} />
            <Route path="/products/operation-management" element={<OperationManagementProduct />} />
            <Route path="/products/web-dev" element={<WebDevelopmentProduct />} />
            <Route path="/products/all" element={<AllProductsPage />} />
            <Route path="/services/company-management" element={<CompanyManagementService />} />
            <Route path="/services/custom-solutions" element={<CustomSolutionsService />} />
            <Route path="/services/system-development" element={<SystemDevelopmentService />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/watch-demo" element={<WatchDemo />} />
            
            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={<AdminPanel />} />
            
            {/* Payment Routes */}
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-failure" element={<PaymentFailure />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </AuthProvider>
    </div>
  );
}

export default App;
