// Payment service for Razorpay integration
class PaymentService {
  constructor() {
    this.razorpayKeyId = process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_1234567890'; // Replace with actual key
    this.loadRazorpayScript();
  }

  loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async createOrder(productData, userData) {
    try {
      const response = await fetch('http://localhost:8000/api/payments/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          product: productData,
          user: userData,
          amount: this.calculateAmount(productData)
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to create order');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  calculateAmount(product) {
    // Extract price from product pricing string
    const priceMatch = product.pricing?.match(/₹([\d,]+)/);
    if (priceMatch) {
      return parseInt(priceMatch[1].replace(/,/g, '')) * 100; // Convert to paise
    }
    return 299900; // Default amount (₹2999)
  }

  async initiatePayment(productData, userData) {
    try {
      await this.loadRazorpayScript();
      
      const orderData = await this.createOrder(productData, userData);
      
      const options = {
        key: this.razorpayKeyId,
        amount: orderData.amount,
        currency: 'INR',
        name: 'Cortex AI Technologies',
        description: productData.title,
        order_id: orderData.id,
        prefill: {
          name: `${userData.first_name} ${userData.last_name}`,
          email: userData.email,
          contact: userData.mobile || '+919876543210'
        },
        theme: {
          color: '#0ea5e9'
        },
        handler: async (response) => {
          await this.handlePaymentSuccess(response, productData, userData);
        },
        modal: {
          ondismiss: () => {
            console.log('Payment cancelled');
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
      
    } catch (error) {
      console.error('Payment initiation failed:', error);
      throw error;
    }
  }

  async handlePaymentSuccess(response, productData, userData) {
    try {
      const verifyResponse = await fetch('http://localhost:8000/api/payments/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
          product: productData,
          user: userData
        })
      });

      if (verifyResponse.ok) {
        const result = await verifyResponse.json();
        // Redirect to success page or show success message
        window.location.href = `/payment-success?order_id=${result.order_id}&product=${encodeURIComponent(productData.title)}`;
      } else {
        throw new Error('Payment verification failed');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      // Redirect to failure page
      window.location.href = `/payment-failure?error=${encodeURIComponent(error.message)}`;
    }
  }

  // Calculate discount amount
  calculateDiscount(originalPrice, discountPercent = 30) {
    return Math.round((originalPrice * discountPercent) / 100);
  }

  // Get discounted price
  getDiscountedPrice(originalPrice, discountPercent = 30) {
    return originalPrice - this.calculateDiscount(originalPrice, discountPercent);
  }
}

export default new PaymentService();
