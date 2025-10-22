import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Mail, Phone, ArrowRight, RefreshCw } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const VerifyOTP = () => {
  const [emailOTP, setEmailOTP] = useState('');
  const [mobileOTP, setMobileOTP] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendLoading, setResendLoading] = useState({ email: false, mobile: false });
  
  const { verifyOTP, resendOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { email, mobile, message } = location.state || {};

  useEffect(() => {
    if (!email || !mobile) {
      navigate('/register');
    }
  }, [email, mobile, navigate]);

  const handleEmailOTPSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await verifyOTP(email, null, emailOTP, 'email');
    
    if (result.success) {
      setSuccess('Email verified successfully!');
      setEmailOTP('');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleMobileOTPSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await verifyOTP(null, mobile, mobileOTP, 'mobile');
    
    if (result.success) {
      setSuccess('Mobile number verified successfully!');
      setMobileOTP('');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleResendOTP = async (type) => {
    setResendLoading({ ...resendLoading, [type]: true });
    
    const result = await resendOTP(
      type === 'email' ? email : null,
      type === 'mobile' ? mobile : null,
      type
    );
    
    if (result.success) {
      setSuccess(`OTP resent to your ${type}`);
    } else {
      setError(result.error);
    }
    
    setResendLoading({ ...resendLoading, [type]: false });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Verify Your Account</CardTitle>
          <CardDescription>
            {message || 'Please verify your email and mobile number'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          {success && (
            <Alert>
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}
          
          {/* Email Verification */}
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900">Email Verification</h3>
              <p className="text-sm text-gray-600">Enter the OTP sent to {email}</p>
            </div>
            
            <form onSubmit={handleEmailOTPSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="emailOTP">Email OTP</Label>
                <Input
                  id="emailOTP"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={emailOTP}
                  onChange={(e) => setEmailOTP(e.target.value)}
                  maxLength="6"
                  required
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  disabled={loading}
                >
                  {loading ? 'Verifying...' : 'Verify Email'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleResendOTP('email')}
                  disabled={resendLoading.email}
                >
                  {resendLoading.email ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Resend'}
                </Button>
              </div>
            </form>
          </div>
          
          {/* Mobile Verification */}
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900">Mobile Verification</h3>
              <p className="text-sm text-gray-600">Enter the OTP sent to {mobile}</p>
            </div>
            
            <form onSubmit={handleMobileOTPSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobileOTP">Mobile OTP</Label>
                <Input
                  id="mobileOTP"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={mobileOTP}
                  onChange={(e) => setMobileOTP(e.target.value)}
                  maxLength="6"
                  required
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  disabled={loading}
                >
                  {loading ? 'Verifying...' : 'Verify Mobile'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleResendOTP('mobile')}
                  disabled={resendLoading.mobile}
                >
                  {resendLoading.mobile ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Resend'}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="text-center">
            <Button 
              variant="outline" 
              onClick={() => navigate('/login')}
              className="w-full"
            >
              Back to Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyOTP;
