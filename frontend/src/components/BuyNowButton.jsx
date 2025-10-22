import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ShoppingCart, CreditCard, Zap, Clock, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import paymentService from '../services/paymentService';

const BuyNowButton = ({ 
  product, 
  variant = "default", 
  size = "default", 
  showDiscount = true,
  className = "" 
}) => {
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          setIsExpired(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      // Store product info for after login
      sessionStorage.setItem('pending_purchase', JSON.stringify(product));
      // Redirect to login
      window.location.href = '/login?redirect=' + encodeURIComponent(window.location.pathname);
      return;
    }

    setIsLoading(true);
    try {
      await paymentService.initiatePayment(product, user);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getDiscountedPrice = () => {
    const priceMatch = product.pricing?.match(/₹([\d,]+)/);
    if (priceMatch) {
      const originalPrice = parseInt(priceMatch[1].replace(/,/g, ''));
      const discountedPrice = paymentService.getDiscountedPrice(originalPrice, 30);
      return `₹${discountedPrice.toLocaleString()}`;
    }
    return product.pricing;
  };

  const getOriginalPrice = () => {
    const priceMatch = product.pricing?.match(/₹([\d,]+)/);
    if (priceMatch) {
      return `₹${priceMatch[1]}`;
    }
    return product.pricing;
  };

  if (isExpired && showDiscount) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="text-center space-y-4 bg-white p-6 rounded-xl shadow-lg border">
          <div className="flex items-center justify-center space-x-4">
            <span className="text-3xl font-bold text-gray-900">{getOriginalPrice()}</span>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              Regular Price
            </span>
          </div>
          
          <Button
            onClick={handleBuyNow}
            disabled={isLoading}
            size="lg"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg"
          >
            {isLoading ? (
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing Payment...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-3">
                <ShoppingCart className="w-6 h-6" />
                <span>Buy Now</span>
                <CreditCard className="w-6 h-6" />
              </div>
            )}
          </Button>
          
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Shield className="w-4 h-4 text-green-600" />
            <span>Secure payment powered by Razorpay</span>
          </div>
        </div>
      </div>
    );
  }

  // Compact version without discount banner
  if (!showDiscount) {
    return (
      <div className={`${className}`}>
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-lg font-semibold text-gray-900">{getOriginalPrice()}</span>
          </div>
          
          <Button
            onClick={handleBuyNow}
            disabled={isLoading}
            size={size}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-sm"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <ShoppingCart className="w-4 h-4" />
                <span>Buy Now</span>
              </div>
            )}
          </Button>
          
          <div className="flex items-center justify-center space-x-1 text-xs text-gray-500">
            <Shield className="w-3 h-3 text-green-600" />
            <span>Secure payment</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {showDiscount && (
        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl flex items-center justify-between shadow-lg">
          <div className="flex items-center space-x-3">
            <Zap className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-base">30% OFF</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span className="font-mono text-base font-bold bg-white/20 px-2 py-1 rounded">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      )}
      
      <div className="text-center space-y-4 bg-white p-6 rounded-xl shadow-lg border">
        {showDiscount && (
          <div className="flex items-center justify-center space-x-4">
            <span className="text-3xl font-bold text-gray-900">{getDiscountedPrice()}</span>
            <span className="text-xl text-gray-500 line-through">{getOriginalPrice()}</span>
            <span className="bg-red-100 text-red-800 text-sm font-bold px-4 py-2 rounded-full border border-red-200">
              Save 30%
            </span>
          </div>
        )}
        
        <Button
          onClick={handleBuyNow}
          disabled={isLoading}
          size="lg"
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg"
        >
          {isLoading ? (
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing Payment...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-3">
              <ShoppingCart className="w-6 h-6" />
              <span>Buy Now</span>
              <CreditCard className="w-6 h-6" />
            </div>
          )}
        </Button>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <Shield className="w-4 h-4 text-green-600" />
          <span>Secure payment powered by Razorpay</span>
        </div>
      </div>
    </div>
  );
};

export default BuyNowButton;
