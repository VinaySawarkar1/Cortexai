import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  Shield, 
  CheckCircle, 
  XCircle,
  LogOut,
  Settings,
  BarChart3,
  Users,
  TrendingUp,
  Activity
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [subscriptions, setSubscriptions] = useState({ products: [], services: [] });
  const [manageSubs, setManageSubs] = useState({ crm: false, hr: false, webdev: false });
  const [savingSubs, setSavingSubs] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/auth/profile', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
        }
        // fetch subscriptions in parallel after profile
        try {
          const subsRes = await fetch('/auth/subscriptions', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (subsRes.ok) {
            const subs = await subsRes.json();
            setSubscriptions({
              products: Array.isArray(subs.products) ? subs.products : [],
              services: Array.isArray(subs.services) ? subs.services : []
            });
            // initialize toggles
            const hasCRM = (subs.products || []).some(p => (p.key || '').toLowerCase() === 'crm');
            const hasHR = (subs.products || []).some(p => (p.key || '').toLowerCase() === 'hr');
            const hasWeb = (subs.services || []).some(s => (s.key || '').toLowerCase().includes('web'));
            setManageSubs({ crm: hasCRM, hr: hasHR, webdev: hasWeb });
          }
        } catch (e) {
          console.error('Error fetching subscriptions:', e);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {profile?.first_name || user?.first_name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your Cortex AI Technologies account
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Account Status</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <Badge variant={profile?.status === 'active' ? 'default' : 'secondary'}>
                  {profile?.status || 'Active'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {profile?.status === 'active' ? 'Account is active' : 'Verification pending'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Email Status</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {profile?.email_verified ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {profile?.email_verified ? 'Email verified' : 'Email not verified'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mobile Status</CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {profile?.mobile_verified ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {profile?.mobile_verified ? 'Mobile verified' : 'Mobile not verified'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Member Since</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'N/A'}
              </div>
              <p className="text-xs text-muted-foreground">
                Account creation date
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Profile Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Profile Information
              </CardTitle>
              <CardDescription>
                Your personal and account details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">First Name</label>
                  <p className="text-lg font-semibold">{profile?.first_name || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Name</label>
                  <p className="text-lg font-semibold">{profile?.last_name || 'N/A'}</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Email Address</label>
                <p className="text-lg font-semibold">{profile?.email || 'N/A'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Mobile Number</label>
                <p className="text-lg font-semibold">{profile?.mobile || 'N/A'}</p>
              </div>
              
              {profile?.company_name && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Company</label>
                  <p className="text-lg font-semibold">{profile.company_name}</p>
                </div>
              )}
              
              {profile?.job_title && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Job Title</label>
                  <p className="text-lg font-semibold">{profile.job_title}</p>
                </div>
              )}
              
              <div className="pt-4">
                <Button className="w-full">
                  <Settings className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="mr-2 h-5 w-5" />
                Account Activity
              </CardTitle>
              <CardDescription>
                Recent activity and account status
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm">Email Verification</span>
                  </div>
                  <Badge variant={profile?.email_verified ? 'default' : 'secondary'}>
                    {profile?.email_verified ? 'Verified' : 'Pending'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm">Mobile Verification</span>
                  </div>
                  <Badge variant={profile?.mobile_verified ? 'default' : 'secondary'}>
                    {profile?.mobile_verified ? 'Verified' : 'Pending'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm">Account Status</span>
                  </div>
                  <Badge variant={profile?.status === 'active' ? 'default' : 'secondary'}>
                    {profile?.status || 'Active'}
                  </Badge>
                </div>
              </div>
              
              <div className="pt-4">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={logout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="mr-2 h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>
                Manage your account and explore our services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <Users className="h-6 w-6 mb-2" />
                  View Products
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <TrendingUp className="h-6 w-6 mb-2" />
                  Analytics
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Settings className="h-6 w-6 mb-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Products & Services */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Active Products</CardTitle>
              <CardDescription>Products currently active on your account</CardDescription>
            </CardHeader>
            <CardContent>
              {subscriptions.products.length === 0 ? (
                <p className="text-sm text-gray-500">No active products. Explore our products to get started.</p>
              ) : (
                <div className="space-y-3">
                  {subscriptions.products.map((p, idx) => (
                    <div key={`${p.key || idx}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{p.name || p.key}</p>
                        <p className="text-xs text-gray-500">Tier: {p.tier || 'standard'}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={p.status === 'active' ? 'default' : 'secondary'}>
                          {p.status || 'active'}
                        </Badge>
                        {p.expires_at && (
                          <p className="text-xs text-gray-500 mt-1">Expires {new Date(p.expires_at).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Services</CardTitle>
              <CardDescription>Services currently active for your account</CardDescription>
            </CardHeader>
            <CardContent>
              {subscriptions.services.length === 0 ? (
                <p className="text-sm text-gray-500">No active services.</p>
              ) : (
                <div className="space-y-3">
                  {subscriptions.services.map((s, idx) => (
                    <div key={`${s.key || idx}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{s.name || s.key}</p>
                        <p className="text-xs text-gray-500">Plan: {s.plan || 'standard'}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={s.status === 'active' ? 'default' : 'secondary'}>
                          {s.status || 'active'}
                        </Badge>
                        {s.expires_at && (
                          <p className="text-xs text-gray-500 mt-1">Expires {new Date(s.expires_at).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Manage Subscriptions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Manage Subscriptions</CardTitle>
              <CardDescription>Toggle products/services for this account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <label className="flex items-center space-x-2 p-3 bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={manageSubs.crm}
                    onChange={e => setManageSubs(s => ({ ...s, crm: e.target.checked }))}
                  />
                  <span>CRM Suite</span>
                </label>
                <label className="flex items-center space-x-2 p-3 bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={manageSubs.hr}
                    onChange={e => setManageSubs(s => ({ ...s, hr: e.target.checked }))}
                  />
                  <span>HR Management</span>
                </label>
                <label className="flex items-center space-x-2 p-3 bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={manageSubs.webdev}
                    onChange={e => setManageSubs(s => ({ ...s, webdev: e.target.checked }))}
                  />
                  <span>Website Development</span>
                </label>
              </div>
              <Button
                disabled={savingSubs}
                onClick={async () => {
                  try {
                    setSavingSubs(true);
                    const token = localStorage.getItem('token');
                    const products = [];
                    const services = [];
                    if (manageSubs.crm) products.push({ key: 'crm', name: 'CRM Suite', status: 'active', tier: 'pro' });
                    if (manageSubs.hr) products.push({ key: 'hr', name: 'HR Management', status: 'active', tier: 'standard' });
                    if (manageSubs.webdev) services.push({ key: 'web-dev', name: 'Website Development', status: 'active', plan: 'monthly' });
                    const resp = await fetch('/auth/subscriptions/set', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                      body: JSON.stringify({ products, services })
                    });
                    if (resp.ok) {
                      setSubscriptions({ products, services });
                    }
                  } catch (e) {
                    console.error('Failed to save subscriptions', e);
                  } finally {
                    setSavingSubs(false);
                  }
                }}
              >
                {savingSubs ? 'Saving...' : 'Save Subscriptions'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
